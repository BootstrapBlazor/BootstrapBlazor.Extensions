import { saveConfig } from "./dockview-config.js";
import { getIcon } from "./dockview-icon.js"

const onAddPanel = panel => {
    updateCloseButton(panel);
    updateTitle(panel);
    observePanelActiveChange(panel)
}

const observePanelActiveChange = panel => {
    panel.api.onDidVisibilityChange(({ isVisible }) => {
        const dockview = panel.accessor;
        if (dockview._isDisposed || dockview.params.maximizing || dockview.params.floatingTransition || !dockview.params.inited) return;

        // Move inactive onlyWhenVisible content back to the template.
        if (!isVisible && panel.api.renderer === 'onlyWhenVisible') {
            movePanelContentToTemplate(panel, false)
        }
    })
}

// Publish each group's active tab, hidden groups included, so C# renders onlyWhenVisible content.
const syncLoadTabs = dockview => {
    if (dockview._isDisposed || !dockview.params || dockview.params.maximizing || dockview.params.floatingTransition || !dockview.params.inited) return;
    if (dockview.params.options.renderer !== 'onlyWhenVisible') return;

    const keys = dockview.groups
        .map(g => g.activePanel)
        .filter(p => p && p.params.key && p.api.renderer === 'onlyWhenVisible')
        .map(p => p.params.key);

    dockview._loadTabs?.fire(keys);
}

const onRemovePanel = event => {
    const dockview = event.accessor

    if (dockview.params.reset) {
        movePanelContentToTemplate(event, true)
    }
    // Data-driven channels (showClose=false) must not enter invisiblePanels, else suppressed by the visible filter
    const isDataChannel = event.params?.showClose === false;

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
    params.index = event.group.delPanelIndex;
    let invisiblePanel = {
        id: event.id,
        title: event.title,
        component: event.view.contentComponent,
        renderer: event.renderer,
        groupId: event.group.id,
        params
    }
    if (!isDataChannel) {
        saveInvisiblePanel(dockview, invisiblePanel)
    }

    if (event.group.children) {
        event.group.children = event.group.children.filter(p => findPanel(p, event) !== null);
        event.group.children.push({
            id: event.id,
            title: event.title,
            params: event.params
        })
    }
}

const updateCloseButton = panel => {
    const showClose = panel.params.showClose ?? panel.accessor.params.options.showClose;
    const tabEle = panel.view.tab.element
    if (showClose) {
        tabEle.classList.remove('dv-tab-on')
        const closeButton = panel.view.tab._content.nextElementSibling;
        if (closeButton) {
            const closeIcon = getIcon('close', false);
            if (closeIcon) {
                closeButton.replaceChild(closeIcon, closeButton.children[0]);
            }
        }
    }
    else {
        tabEle.classList.add('dv-tab-on')
    }
}

const updateTitle = panel => {
    const tabEle = panel.view.tab.element;
    const contents = [...panel.view.content.element.children];
    const titleElement = contents.find(i => i.classList.contains('bb-dockview-item-title'));
    if (titleElement) {
        tabEle.replaceChild(titleElement, panel.view.tab._content);
    }
    else {
        const titleBarElement = contents.find(i => i.classList.contains('bb-dockview-item-title-icon'));
        if (titleBarElement) {
            titleBarElement.removeAttribute('title');
            tabEle.insertAdjacentElement("afterbegin", titleBarElement);
            panel.titleMenuEle = titleBarElement;
        }
    }
}

export const getRootContent = options => options.content.find(c => c.layoutName === options.layoutName) || options.content[0]

const normalizeRenderer = (renderer, fallback) => {
    if (fallback === 'onlyWhenVisible' && renderer === 'always') return 'onlyWhenVisible';

    return renderer || fallback;
}

const getPanelsFromOptions = options => {
    const rootContent = getRootContent(options)
    return rootContent ? getPanels(rootContent, options) : []
}

const getPanels = (contentItem, options, parent = {}, panels = []) => {
    if (contentItem.type === 'component') {
        panels.push({
            id: contentItem.id,
            groupId: contentItem.groupId,
            title: contentItem.title,
            renderer: normalizeRenderer(contentItem.renderer, options.renderer),
            tabComponent: contentItem.componentName,
            contentComponent: contentItem.componentName,
            params: { ...contentItem, parentType: parent.type, parentId: parent.id }
        });
    }
    else {
        contentItem.content?.forEach(item => getPanels(item, options, contentItem, panels))
    }
    return panels
}

const findContentFromPanels = (panels, content) => {
    return panels.find((p => p.params.key && p.params.key === content.params.key) || p.id === content.id || p.title === content.title);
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

    dockview.params.invisiblePanels = invisiblePanels.filter(p => p.params.key !== invisiblePanel.params.key)
    saveConfig(dockview)
}

export const movePanelContentToTemplate = (panel, titleMenu = false) => {
    const dockview = panel.accessor
    if (panel.view.content.element) {
        if (titleMenu && panel.titleMenuEle) {
            panel.view.content.element.append(panel.titleMenuEle)
        }
        if (dockview.params.template) {
            dockview.params.template.append(panel.view.content.element)
        }
    }
}

export { onAddPanel, observePanelActiveChange, onRemovePanel, getPanelsFromOptions, findContentFromPanels, deleteInvisiblePanel, normalizeRenderer, syncLoadTabs, updateCloseButton };
