// Panel lifecycle bookkeeping: visibility moves/first-visible marks, loadTabs publishes, closed-panel list.
import { saveConfig } from "./dockview-config.js";
import { movePanelContentToTemplate, updateCloseButton, updateTitle } from "./dockview-panel.js"

// Mark the first visible sibling view so CSS can drop the container-edge separator.
const markFirstVisibleElement = group => {
    if (!group) return
    const viewContainerEle = group.element.parentElement?.parentElement;

    if (!viewContainerEle?.classList.contains('dv-view-container')) return
    const className = 'first-visible';
    let firstVisible = null;
    [...viewContainerEle.children].forEach(ele => {
        ele.classList.remove(className);
        if (!firstVisible && ele.classList.contains('dv-view') && ele.classList.contains('visible')) {
            firstVisible = ele;
        }
    })
    firstVisible?.classList.add(className);
}

const onAddPanel = panel => {
    updateCloseButton(panel);
    updateTitle(panel);
    observePanelActiveChange(panel)
}

// The layout is being built or is mid-transition; visibility/loadTabs notifications would be noise.
const isSettling = dockview => dockview._isDisposed || !dockview.params || dockview.params.maximizing || dockview.params.floatingTransition || !dockview.params.inited

const observePanelActiveChange = panel => {
    panel.api.onDidVisibilityChange(({ isVisible }) => {
        const dockview = panel.accessor;
        if (isSettling(dockview)) return;

        // Move inactive onlyWhenVisible content back to the template.
        if (!isVisible && panel.api.renderer === 'onlyWhenVisible') {
            movePanelContentToTemplate(panel, false)
        }
    })
}

// Publish each group's active tab, hidden groups included, so C# renders onlyWhenVisible content.
const syncLoadTabs = dockview => {
    if (isSettling(dockview)) return;
    if (dockview.params.options.renderer !== 'onlyWhenVisible') return;

    const keys = dockview.groups
        .map(g => g.activePanel)
        .filter(p => p && p.params.key && p.api.renderer === 'onlyWhenVisible')
        .map(p => p.params.key);

    dockview._loadTabs?.fire(keys);
}

const onRemovePanel = event => {
    const dockview = event.accessor

    if (dockview.params.resetting) {
        movePanelContentToTemplate(event, true)
    }
    // Data-driven channels (showClose=false) never enter invisiblePanels; skip their geometry reads.
    if (event.params?.showClose === false) return;

    const isEdgeGroup = event.group.api.location.type === 'edge';
    const params = { ...event.params };
    if (isEdgeGroup) {
        delete params.currentPosition;
    }
    else {
        const geoEle = event.group.api.location.type === 'floating'
            ? (event.group.element.closest('.dv-resize-container') ?? event.group.element.parentElement)
            : event.group.element.parentElement;
        params.currentPosition = {
            width: geoEle.offsetWidth,
            height: geoEle.offsetHeight,

            top: geoEle.offsetTop,
            left: geoEle.offsetLeft
        };
    }
    const invisiblePanel = {
        id: event.id,
        title: event.title,
        component: event.view.contentComponent,
        renderer: event.renderer,
        groupId: event.group.id,
        params
    }
    saveInvisiblePanel(dockview, invisiblePanel)
}

const saveInvisiblePanel = (dockview, invisiblePanel) => {
    const { invisiblePanels } = dockview.params;
    if (!invisiblePanels) return
    invisiblePanels.push(invisiblePanel)
    const timer = setTimeout(() => {
        clearTimeout(timer)
        saveConfig(dockview)
    }, 0);
}

const deleteInvisiblePanel = (dockview, invisiblePanel) => {
    const { invisiblePanels } = dockview.params;
    if (!invisiblePanels) return

    dockview.params.invisiblePanels = invisiblePanels.filter(p => p.params.key !== invisiblePanel.params.key)
    saveConfig(dockview)
}

export { onAddPanel, onRemovePanel, deleteInvisiblePanel, syncLoadTabs, markFirstVisibleElement };