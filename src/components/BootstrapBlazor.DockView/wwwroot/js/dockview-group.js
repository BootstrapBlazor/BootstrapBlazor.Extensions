// Group initialization, header action wiring, and panel add/remove orchestration.
import { getIcons, getIcon } from "./dockview-icon.js"
import { findContentFromPanels } from "./dockview-panel.js"
import { deleteInvisiblePanel, syncLoadTabs } from "./dockview-panel-state.js"
import { saveConfig } from "./dockview-config.js"
import EventHandler from '../../BootstrapBlazor/modules/event-handler.js'
import { findEdgeGroupByOrigin, getOriginKey, toggleFloatingGroupId, floatGroup, dockGroup, toggleFloatingPackup, pinToEdge, closeEdgeGroup, applyGroupLock, setGroupMaximizeClass, onMaximizedGroupChange, observeOverlayChange, observeFloatingGroupLocationChange, resetActionStates, reRenderActionStates, isLocked, floatingMaximize, floatingExitMaximized, isFloatingGroup, isFloatingPackup } from "./dockview-group-actions.js"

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

// Wrapper-created floating groups bypass core's onDidAddGroup; initialize them here.
const initGroup = group => {
    const dockview = group.api.accessor;

    group.header.onDrop(() => {
        saveConfig(dockview)
    })
    group.model.contentContainer.dropTarget.onDrop(() => {
        saveConfig(dockview);
        markFirstVisibleElement(group)
    })

    group.api.onDidVisibilityChange(() => syncLoadTabs(dockview))
    group.api.onDidActivePanelChange(() => syncLoadTabs(dockview))

    createGroupActions(group);
}

const onAddGroup = group => initGroup(group)

const addPanelFromOptions = (dockview, panel, panels, index) => {
    if (panel.groupId) {
        addPanelToExistingGroup(dockview, panel, index)
    }
    else {
        addPanelToNewGroup(dockview, panel, panels)
    }
    deleteInvisiblePanel(dockview, panel)
}

const addPanelToExistingGroup = (dockview, panel, index) => {
    let group = dockview.api.getGroup(panel.groupId)
    // The group may have moved (floated/docked) since this panel was closed; toggleFloatingGroupId toggles its grid<->floating
    // id. If our entry is empty/gone but the counterpart holds the panels, route there so the panel rejoins the group.
    if (!group || group.panels.length === 0) {
        const counterpart = dockview.api.getGroup(toggleFloatingGroupId(panel.groupId))
        if (counterpart && counterpart.panels.length > 0) group = counterpart
    }

    if (!group || group.panels.length === 0) {
        const edgeGroup = findEdgeGroupByOrigin(dockview, panel.groupId)
        if (edgeGroup) {
            group = edgeGroup
            panel.params = { ...panel.params, edgeOrigin: getOriginKey(panel.groupId) }
        }
    }

    if (!group && panel.params?.edgeOrigin) {
        group = dockview.api.getGroup(panel.params.edgeOrigin)
    }
    // Empty pre-existing group = deleted-side placeholder (deferred actions + collapsed branch); a populated one is healthy.
    const reusedEmptyGroup = !!group && group.panels.length === 0;
    const isNewFloatingGroup = !group;
    let { rect = {}, packup, currentPosition } = panel.params || {}
    if (!group) {
        group = dockview.createGroup({ id: panel.groupId })
        const width = dockview.width > 500 ? 500 : (dockview.width - 10)
        const height = dockview.height > 460 ? 460 : (dockview.height - 10)
        const left = (dockview.width - width) / 2
        const top = (dockview.height - height) / 2
        // Prefer currentPosition (saved on hide) over rect (only refreshed on un-float) to keep last size & position.

        const validPosition = (currentPosition?.width ?? 0) >= 120 && (currentPosition?.height ?? 0) >= 80
        const floatingGroupRect = validPosition
            ? { width: currentPosition.width, height: currentPosition.height, position: { top: currentPosition.top, left: currentPosition.left } }
            : ((rect?.width ?? 0) > 0
                ? rect
                : { width, height: packup?.isPackup ? packup.height : height, position: { left, top } })
        dockview.addFloatingGroup(group, { ...floatingGroupRect, skipRemoveGroup: true })
        const overlay = dockview.floatingGroups.find(fg => fg.group.id == group.id).overlay
        observeOverlayChange(overlay, group)

        observeFloatingGroupLocationChange(group)
        initGroup(group);
    }
    else {
        if (group.api.location.type === 'grid') {
            let isVisible = dockview.isVisible(group)
            if (isVisible === false) {
                dockview.setVisible(group, true)
            }
        }
    }

    // Restore a saved dimension only when the group collapsed to its minimum; if the structure already gave it a real
    // size, restoring a stale saved value would shrink it and squeeze/blank a sibling.
    let initialWidth, initialHeight;
    if (reusedEmptyGroup && group.api.location.type === 'grid' && group.element.parentElement) {
        const cp = panel.params?.currentPosition;
        const { offsetWidth, offsetHeight } = group.element.parentElement;
        if (cp?.width > offsetWidth && offsetWidth <= group.minimumWidth + 2) initialWidth = cp.width;
        if (cp?.height > offsetHeight && offsetHeight <= group.minimumHeight + 2) initialHeight = cp.height;
    }
    dockview.addPanel({
        id: panel.id,
        title: panel.title,
        inactive: true,
        renderer: panel.renderer,
        component: panel.component,
        position: { referenceGroup: group, index: index || 0 },
        initialWidth,
        initialHeight,
        params: { ...panel.params, rect, packup, visible: true }
    })

    // addPanel is inactive; activate so a freshly created floating group isn't blank.
    if (isNewFloatingGroup) {
        group.panels.find(p => p.id === panel.id)?.api.setActive();
    }

    if (group.api.location.type === 'edge') {
        reRenderActionStates(group)
    }

    // Placeholder deferred its action states while empty (see resetActionStates); re-render now it has a panel.
    if (reusedEmptyGroup && group.api.location.type === 'grid') {
        reRenderActionStates(group);
        // The restore left a _pendingSize; clear it so a later setVisible(true) (float->dock) won't replay this stale size.
        if (initialWidth > 0 || initialHeight > 0) group.api._pendingSize = undefined;
    }
}

const addPanelToNewGroup = (dockview, panel, panels) => {
    let { position = {}, packupHeight, isPackup, isMaximized } = panel.params || {}
    let brothers = panels.filter(p => p.params.parentId == panel.params.parentId && p.id != panel.id)
    let group, direction
    if (brothers.length > 0 && brothers[0].params.parentType == 'group') {
        group = dockview.groups.find(g => findContentFromPanels(g.panels, brothers[0]))
    }
    else {
        let targetPanel
        for (let i = 0, len = panels.length; i < len; i++) {
            if (panels[i]?.id === panel.id) {
                if (i == len - 1) {
                    targetPanel = panels[i - 1]
                    group = dockview.groups.find(g => findContentFromPanels(g.panels, targetPanel))
                    direction = getOrientation(dockview.gridview.root, group) === 'VERTICAL' ? 'below' : 'right'
                    break
                }
                else {
                    targetPanel = panels[i + 1]
                    group = dockview.groups.find(g => findContentFromPanels(g.panels, targetPanel))
                    direction = getOrientation(dockview.gridview.root, group) === 'VERTICAL' ? 'above' : 'left'
                    break
                }
            }
        }
    }
    let option = {
        id: panel.id,
        title: panel.title,
        inactive: true,
        renderer: panel.renderer,
        component: panel.component,
        position: { referenceGroup: group },
        params: { ...panel.params, isPackup, packupHeight, isMaximized, position }
    }
    if (direction) option.position.direction = direction
    dockview.addPanel(option);
}

const getOrientation = function (child, group) {
    if (child.children) {
        let targetGroup = child.children.find(item => !item.children && item.element === group.element)
        if (targetGroup) {
            return child.orientation
        }
        else {
            for (const item of child.children) {
                let orientation = getOrientation(item, group)
                if (orientation) {
                    return orientation
                }
            }
        }
    }
    else {
        return false
    }
}

const createGroupActions = group => {
    const actionContainer = group.header.element.querySelector('.dv-right-actions-container');
    getIcons().forEach(item => {
        if (item.name !== 'bar') {
            const icon = getIcon(item.name);
            actionContainer.append(icon);
        }
    });
    setTimeout(() => {
        resetActionStates(group, actionContainer);
        if (isFloatingGroup(group) && isFloatingPackup(group)) {
            group.panels.forEach(panel => panel.view.content.element.classList.add('bb-overflowHidden'))
        }
    }, 0)
    addActionEvent(group, actionContainer);
}

const disposeGroup = group => removeActionEvent(group)

// Coalesce refreshes per instance: at most one microtask pending.
const actionStatesPending = new WeakSet()
const refreshActionStates = dockview => {
    if (!dockview?.params || dockview._isDisposed) return
    if (actionStatesPending.has(dockview)) return
    actionStatesPending.add(dockview)
    queueMicrotask(() => {
        actionStatesPending.delete(dockview)
        if (dockview._isDisposed) return
        dockview.groups.forEach(reRenderActionStates)

        dockview.element?.dispatchEvent(new Event('bb-dockview-actions-refreshed'))
    })
}

const addActionEvent = group => {
    const actionContainer = group.header.element.querySelector('.dv-right-actions-container');

    const panelOfTab = tab => tab && group.panels.find(p => p.view?.tab?.element && tab.contains(p.view.tab.element))
    const isClosable = panel => panel
        ? (panel.params.showClose ?? group.api.accessor.params.options.showClose ?? true) !== false
        : true

    const header = group.header.element
    const guards = [
        ['click', '.dv-default-tab-action:not(.bb-dockview-item-title-icon)', e => {
            const panel = panelOfTab(e.delegateTarget.closest('.dv-tab'))
            if (isClosable(panel) && !isLocked(group)) return
            e.preventDefault()
            e.stopPropagation()
        }],
        ['keydown', '.dv-tab', e => {
            if (e.target !== e.delegateTarget) return
            if (e.key !== 'Delete' && e.key !== 'Backspace') return
            if (isClosable(panelOfTab(e.delegateTarget)) && !isLocked(group)) return
            e.preventDefault()
            e.stopPropagation()
        }]
    ]
    guards.forEach(([event, selector, handler]) => EventHandler.on(header, event, selector, handler))
    group.addDisposables({
        dispose: () => guards.forEach(([event, selector, handler]) => EventHandler.off(header, event, selector, handler))
    })

    EventHandler.on(actionContainer, 'click', '.bb-dockview-control-icon', e => {
        const ele = e.delegateTarget;
        if (ele.classList.contains('bb-dockview-control-icon-lock')) {
            applyGroupLock(group, actionContainer, false);
            group.api.accessor._lockChanged?.fire({ keys: group.panels.map(panel => panel.params.key), isLock: false });
            refreshActionStates(group.api.accessor)
        }
        else if (ele.classList.contains('bb-dockview-control-icon-unlock')) {
            applyGroupLock(group, actionContainer, true);
            group.api.accessor._lockChanged?.fire({ keys: group.panels.map(panel => panel.params.key), isLock: true });
            refreshActionStates(group.api.accessor)
        }
        else if (ele.classList.contains('bb-dockview-control-icon-restore')) {
            toggleGroupMaximize(group, true);
        }
        else if (ele.classList.contains('bb-dockview-control-icon-full')) {
            toggleGroupMaximize(group, false);
        }
        else if (ele.classList.contains('bb-dockview-control-icon-dock')) {
            dockGroup(group);
        }
        else if (ele.classList.contains('bb-dockview-control-icon-float')) {
            floatGroup(group, initGroup);
        }
        else if (ele.classList.contains('bb-dockview-control-icon-down')) {
            toggleFloatingPackup(group, actionContainer, true);
        }
        else if (ele.classList.contains('bb-dockview-control-icon-close') && ele.parentElement.classList.contains('dv-right-actions-container')) {
            closeGroup(group, actionContainer, true);
        }
        else if (e.target.classList.contains('dv-default-tab-content')) {
            const targetTabEle = e.target.closest('.dv-tab')
            group.api.accessor.moveGroupOrPanel({
                from: { groupId: group.id, panelId: group.panels.find(p => p.view.tab.element.parentElement == targetTabEle).id },
                to: {
                    group,
                    position: 'center',
                    index: 0,
                },
            });
        }
        else if (ele.classList.contains('bb-dockview-control-icon-pin') || ele.classList.contains('bb-dockview-control-icon-pushpin')) {
            pinToEdge(group)
        }
    });
}

const removeActionEvent = group => {
    const actionContainer = group.header.element.querySelector('.dv-right-actions-container');

    EventHandler.off(actionContainer, 'click', '.bb-dockview-control-icon');
}

const toggleGroupMaximize = (group, maximize) => {
    const dockview = group.api.accessor;
    const type = group.model.location.type;
    if (type == 'edge') return;
    dockview.params.maximizing = true;
    try {
        if (type === 'grid') {
            maximize ? dockview.exitMaximizedGroup() : group.api.maximize();
        }
        else {
            maximize ? floatingExitMaximized(group) : floatingMaximize(group);
            setGroupMaximizeClass(group, !maximize);
        }
    }
    finally {
        dockview.params.maximizing = false;
    }

    refreshActionStates(dockview)
}

const closeGroup = group => {
    if (isLocked(group)) return
    const dockview = group.api.accessor
    if (group.model.location.type == 'edge') {
        closeEdgeGroup(dockview, group)
        saveConfig(dockview)
        return
    }
    group.api.close()
}

export { onAddGroup, addPanelFromOptions, applyGroupLock, disposeGroup, closeEdgeGroup, onMaximizedGroupChange, refreshActionStates, markFirstVisibleElement, isLocked };
export { unpinFromEdge, observeFloatingGroupLocationChange, observeOverlayChange } from "./dockview-group-actions.js";
