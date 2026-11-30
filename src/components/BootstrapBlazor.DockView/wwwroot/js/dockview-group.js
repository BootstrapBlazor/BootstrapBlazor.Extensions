import { getIcons, getIcon } from "./dockview-icon.js"
import { deleteInvisiblePanel, findContentFromPanels, syncLoadTabs } from "./dockview-panel.js"
import { saveConfig } from "./dockview-config.js"
import { markFirstVisibleElement } from "./dockview-utils.js"
import EventHandler from '../../BootstrapBlazor/modules/event-handler.js'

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

const addGroupWithPanel = (dockview, panel, panels, index) => {
    if (panel.groupId) {
        addPanelWidthGroupId(dockview, panel, index)
    }
    else {
        addPanelWidthCreatGroup(dockview, panel, panels)
    }
    deleteInvisiblePanel(dockview, panel)
}

const getOriginBase = id => id.split('_')[0]

const findOriginGroup = group => {
    const key = getOriginBase(group.id)
    return group.api.accessor.groups.find(g => g.id !== group.id && getOriginBase(g.id) === key)
}

const findEdgeGroupByOrigin = (dockview, groupId) => {
    const originId = getOriginBase(groupId)
    return dockview.groups.find(g =>
        g.model.location.type === 'edge' &&
        g.panels.some(p => p.params?.edgeOrigin && getOriginBase(p.params.edgeOrigin) === originId)
    )
}

const addPanelWidthGroupId = (dockview, panel, index) => {
    let group = dockview.api.getGroup(panel.groupId)
    // The group may have moved (floated/docked) since this panel was closed; getFloatingId toggles its grid<->floating
    // id. If our entry is empty/gone but the counterpart holds the panels, route there so the panel rejoins the group.
    if (!group || group.panels.length === 0) {
        const counterpart = dockview.api.getGroup(getFloatingId(panel.groupId))
        if (counterpart && counterpart.panels.length > 0) group = counterpart
    }

    if (!group || group.panels.length === 0) {
        const edgeGroup = findEdgeGroupByOrigin(dockview, panel.groupId)
        if (edgeGroup) {
            group = edgeGroup
            panel.params = { ...panel.params, edgeOrigin: getOriginBase(panel.groupId) }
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

const addPanelWidthCreatGroup = (dockview, panel, panels) => {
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
        if (showUp(group) && getUpState(group)) {
            group.panels.forEach(panel => panel.view.content.element.classList.add('bb-overflowHidden'))
        }
    }, 0)
    addActionEvent(group, actionContainer);
}

const disposeGroup = group => removeActionEvent(group)

const resetActionStates = (group, actionContainer) => {
    const dockview = group.api.accessor;
    // Empty group: `[].every()` is vacuously true so every show*() falls back to options defaults, wrongly showing
    // buttons that stick once re-filled. Defer until it has panels (re-rendered on insert in addPanelWidthGroupId).
    if (group.panels.length === 0) return;

    const isEdge = group.model.location.type == 'edge'

    const noOrigin = group.model.location.type == 'floating' && !findOriginGroup(group)
    actionContainer.classList.toggle('bb-no-origin', noOrigin)
    // bb-show-lock only gates the button; apply the lock STATE regardless so a locked group stays locked when showLock=false.
    actionContainer.classList.toggle('bb-show-lock', !!showLock(dockview, group))
    if (isLocked(group)) {
        toggleLock(group, actionContainer, true, false)
    }

    const showPinButton = isEdge || !!(showPin(dockview, group) && showFloat(dockview, group) && !noOrigin)
    actionContainer.classList.toggle('bb-show-pin', showPinButton)
    if (showPinButton) {
        actionContainer.classList.toggle('bb-pin', getPinState(group));

        toggleIconDisabled(actionContainer, '.bb-dockview-control-icon-pin, .bb-dockview-control-icon-pushpin', !canPin(group))
    }

    const showMaxButton = !isEdge && (!!showMaximize(dockview, group) || !!getMaximizeState(group))
    actionContainer.classList.toggle('bb-show-maximize', showMaxButton)
    if (showMaxButton && getMaximizeState(group)) {
        setGroupMaximizeClass(group, true);
    }
    const showFloatButton = !isEdge && (!!showFloat(dockview, group) || getFloatState(group))
    actionContainer.classList.toggle('bb-show-float', showFloatButton)
    if (showFloatButton) {
        if (getFloatState(group)) {
            actionContainer.classList.add('bb-float');

            toggleIconDisabled(actionContainer, '.bb-dockview-control-icon-dock', isLocked(group))
        }

        toggleIconDisabled(actionContainer, '.bb-dockview-control-icon-float', !canFloat(group))
    }
    actionContainer.classList.toggle('bb-up', showUp(group) && !getUpState(group))
}

// Re-render action buttons after an empty placeholder gains a panel (its actions were deferred while empty).
const reRenderActionStates = group => {
    const actionContainer = group.header.element.querySelector('.dv-right-actions-container');
    if (actionContainer) resetActionStates(group, actionContainer);
}

const toggleIconDisabled = (actionContainer, selector, disabled) => {
    actionContainer.querySelectorAll(selector).forEach(icon => icon.classList.toggle('bb-disabled', !!disabled))
}

const refreshActionStates = dockview => {
    if (!dockview?.params || dockview._isDisposed) return
    if (dockview.params.actionStatesPending) return
    dockview.params.actionStatesPending = true
    queueMicrotask(() => {
        dockview.params.actionStatesPending = false
        if (dockview._isDisposed) return
        dockview.groups.forEach(reRenderActionStates)

        dockview.element?.dispatchEvent(new Event('bb-dockview-actions-refreshed'))
    })
}

const showLock = (dockview, group) => {
    const { options } = dockview.params;
    return group.panels.every(panel => panel.params.showLock === null)
        ? options.showLock
        : group.panels.some(panel => panel.params.showLock === true)
}
const showPin = (dockview, group) => {
    const { options } = dockview.params;
    return group.panels.every(panel => panel.params.showPin === null || panel.params.showPin === undefined)
        ? options.showPin
        : group.panels.some(panel => panel.params.showPin === true)
}
const getPinState = group => {
    return group.model.location.type == 'edge'
}

const getLockState = (dockview, group) => {
    if (group.locked) return true;
    const { options } = dockview.params;
    return group.panels.every(p => p.params.isLock == null)
        ? options.lock
        : group.panels.some(p => p.params.isLock === true);
}

const isLocked = group => getLockState(group.api.accessor, group)

const showUp = (group) => {
    return group.model.location.type == 'floating'
}
const getUpState = (group) => {
    return group.getParams().packup?.isPackup
}
const showMaximize = (dockview, group) => {
    const { options } = dockview.params;
    return group.panels.every(p => p.params.showMaximize === null)
        ? options.showMaximize
        : group.panels.some(p => p.params.showMaximize === true);
}

const getMaximizeState = (group) => {
    const type = group.model.location.type
    return type === 'grid'
        ? group.api.isMaximized()
        // A floating group's maximize state is stored in rect.isMaximized.
        : (type === 'floating' ? group.getParams().rect?.isMaximized === true : false)
}

const showFloat = (dockview, group) => {
    const { options } = dockview.params;
    return group.panels.every(panel => panel.params.showFloat === null)
        ? options.showFloat
        : group.panels.some(panel => panel.params.showFloat === true)
}

const getFloatState = group => group.model.location.type === 'floating';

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
            toggleLock(group, actionContainer, false);
            group.api.accessor._lockChanged?.fire({ keys: group.panels.map(panel => panel.params.key), isLock: false });
            refreshActionStates(group.api.accessor)
        }
        else if (ele.classList.contains('bb-dockview-control-icon-unlock')) {
            toggleLock(group, actionContainer, true);
            group.api.accessor._lockChanged?.fire({ keys: group.panels.map(panel => panel.params.key), isLock: true });
            refreshActionStates(group.api.accessor)
        }
        else if (ele.classList.contains('bb-dockview-control-icon-restore')) {
            toggleFull(group, true);
        }
        else if (ele.classList.contains('bb-dockview-control-icon-full')) {
            toggleFull(group, false);
        }
        else if (ele.classList.contains('bb-dockview-control-icon-dock')) {
            dock(group);
        }
        else if (ele.classList.contains('bb-dockview-control-icon-float')) {
            float(group);
        }
        else if (ele.classList.contains('bb-dockview-control-icon-down')) {
            down(group, actionContainer, true);
        }
        else if (ele.classList.contains('bb-dockview-control-icon-close') && ele.parentElement.classList.contains('dv-right-actions-container')) {
            close(group, actionContainer, true);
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

const EDGE_PREFIX = 'bb-edge-'

const EDGE_INITIAL_SIZE = 300
const EDGE_MIN_SIZE = 180

const findEdgeGroup = (dockview, position) =>
    dockview.groups.find(g => g.model.location.type == 'edge' && g.model.location.position == position)

const getEdgeSide = group => {
    const dockview = group.api.accessor
    const root = dockview.gridview?.element ?? dockview.element
    if (!root) return 'left'
    const rect = group.element.getBoundingClientRect()
    const rootRect = root.getBoundingClientRect()
    if (!(rect.width > 0) || !(rootRect.width > 0)) {
        const left = group.element.offsetLeft
        const width = group.element.offsetWidth
        return left > 0 && Math.abs(left + width - root.offsetWidth) <= 1 ? 'right' : 'left'
    }
    return rect.left + rect.width / 2 <= rootRect.left + rootRect.width / 2 ? 'left' : 'right'
}

const pinToEdge = group => {
    const dockview = group.api.accessor

    if (group.model.location.type == 'edge') return unpinFromEdge(group)

    if (!canPin(group)) return

    let floatingSide
    if (group.model.location.type == 'floating') {
        const origin = findOriginGroup(group)
        if (!origin) return

        floatingSide = getEdgeSide(group)
        dock(group)
        group = origin
        if (group.model.location.type != 'grid') return
    }
    if (group.panels.length == 0) return

    const position = floatingSide ?? getEdgeSide(group)
    const originId = group.id

    const initialSize = EDGE_INITIAL_SIZE

    let edgeGroup = findEdgeGroup(dockview, position)
    if (!edgeGroup) {
        dockview.addEdgeGroup(position, {
            id: `${EDGE_PREFIX}${position}`,
            initialSize,
            minimumSize: EDGE_MIN_SIZE,
            collapsedSize: 35,

            autoHide: true,

            autoReveal: true
        })
        edgeGroup = findEdgeGroup(dockview, position)
    }
    if (!edgeGroup) return

    const panels = [...group.panels]

    const activePanel = group.activePanel
    panels.forEach(panel => {
        panel.params.edgeOrigin = originId
        dockview.moveGroupOrPanel({
            from: { groupId: group.id, panelId: panel.id },
            to: { group: edgeGroup, position: 'center' },
            keepEmptyGroups: true
        })
    })
    activePanel.api.setActive()

    dockview.setVisible(group, false)
    reRenderActionStates(group)

    edgeGroup.api.collapse()
    reRenderActionStates(edgeGroup)
    saveConfig(dockview)
}

const unpinFromEdge = (group, originId) => {
    const dockview = group.api.accessor

    if (isLocked(group)) return
    const position = group.model.location.position
    const panels = [...group.panels]
    if (panels.length == 0) {
        dockview.removeEdgeGroup(position)
        saveConfig(dockview)
        return
    }

    const activePanel = group.activePanel

    const byOrigin = new Map()
    panels.forEach(panel => {
        const key = panel.params.edgeOrigin || ''
        if (!byOrigin.has(key)) byOrigin.set(key, [])
        byOrigin.get(key).push(panel)
    })

    let fallback
    byOrigin.forEach((list, key) => {
        if (originId !== undefined && key !== originId) return
        let target = key ? dockview.groups.find(g => g.id === key) : null
        if (!target) {
            if (!fallback) {
                fallback = dockview.addGroup({ direction: position == 'right' ? 'right' : 'left' })
            }
            target = fallback
        }
        if (!target) return
        dockview.setVisible(target, true)
        const keepActive = list.includes(activePanel) ? activePanel : undefined
        list.forEach(panel => {
            dockview.moveGroupOrPanel({
                from: { groupId: group.id, panelId: panel.id },
                to: { group: target, position: 'center' },
                keepEmptyGroups: true
            })
            delete panel.params.edgeOrigin
        })
        keepActive?.api.setActive()
        reRenderActionStates(target)
    })

    if (group.panels.length == 0 && dockview.getEdgeGroup(position)) {
        dockview.removeEdgeGroup(position)
    }
    saveConfig(dockview)
}

const removeActionEvent = group => {
    const actionContainer = group.header.element.querySelector('.dv-right-actions-container');

    EventHandler.off(actionContainer, 'click', '.bb-dockview-control-icon');
}

const toggleLock = (group, actionContainer, isLock, persist = true) => {
    group.locked = isLock ? 'no-drop-target' : isLock
    group.panels.forEach(panel => panel.params.isLock = isLock);
    if (isLock) {
        actionContainer.classList.add('bb-lock')
    }
    else {
        actionContainer.classList.remove('bb-lock')
    }
    if (persist) {
        saveConfig(group.api.accessor)
    }
}

const setGroupMaximizeClass = (group, maximized) => {
    const actionContainer = group.header.element.querySelector('.dv-right-actions-container');
    actionContainer?.classList.toggle('bb-maximize', maximized);
    group.element.parentElement?.classList.toggle('bb-maximize', maximized);
}

const onMaximizedGroupChange = event => {
    const dockview = event.group.api.accessor;
    dockview.groups.forEach(group => {
        if (group.model.location.type === 'grid') {
            setGroupMaximizeClass(group, false);
        }
    });
    if (event.isMaximized) {
        setGroupMaximizeClass(event.group, true);
    }
}

const toggleFull = (group, maximize) => {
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

const float = group => {
    if (!canFloat(group)) return;
    const dockview = group.api.accessor
    const width = dockview.width > 500 ? 500 : (dockview.width - 10)
    const height = dockview.height > 460 ? 460 : (dockview.height - 10)
    const left = (dockview.width - width) / 2
    const top = (dockview.height - height) / 2
    const { rect, packup } = group.getParams()
    const floatingGroupRect = rect || {
        width, height: packup?.isPackup ? packup.height : height, position: { left, top }
    }
    dockview.params.maximizing = true;
    try {
        group.api.isMaximized() && group.api.exitMaximized()
    }
    finally {
        dockview.params.maximizing = false;
    }
    createFloatingGroup(group, floatingGroupRect)
    saveConfig(dockview)
}

const countGridGroupsWithPanels = dockview =>
    dockview.groups.filter(g => g.panels.length > 0 && g.model.location.type === 'grid').length

const canFloat = group => {
    if (isLocked(group)) return false;

    if (group.model.location.type == 'edge') return false;
    const dockview = group.api.accessor;
    if (countGridGroupsWithPanels(dockview) <= 1) return false;
    if (group.element.closest('.dv-resize-container')) return
    if (group.element.querySelector('.dv-resize-container')) return
    return true
}

const canPin = group => {
    if (isLocked(group)) return false
    const type = group.model.location.type
    if (type == 'edge') return true
    if (group.panels.length == 0) return false
    if (type == 'floating' && !findOriginGroup(group)) return false
    const dockview = group.api.accessor
    const count = countGridGroupsWithPanels(dockview)

    return type == 'floating' ? count + 1 > 1 : count > 1
}

const createFloatingGroup = (group, rect) => {
    const dockview = group.api.accessor
    let floatingGroup
    // Keep active content mounted while the whole group becomes a floating group.
    dockview.params.floatingTransition = true
    try {
        floatingGroup = dockview.createGroup({ id: getFloatingId(group.id) });
        observeFloatingGroupLocationChange(floatingGroup)
        const activePanel = group.activePanel
        group.panels.slice(0).forEach((panel, index) => {
            dockview.moveGroupOrPanel({
                from: { groupId: group.id, panelId: panel.id },
                to: { group: floatingGroup, position: 'center', index },
                keepEmptyGroups: true,
            })
        })
        dockview.setVisible(group, false)
        dockview.addFloatingGroup(floatingGroup, { ...rect, skipRemoveGroup: true })
        activePanel.api.setActive()
        const overlay = dockview.floatingGroups.find(fg => fg.group.id == floatingGroup.id).overlay
        observeOverlayChange(overlay, floatingGroup)
        initGroup(floatingGroup)
    }
    finally {
        dockview.params.floatingTransition = false
    }
    return floatingGroup
}

const MIN_FLOAT_WIDTH = 200
const clampFloatingSize = (overlay, group) => {
    const shell = floatingShell(group)
    if (!shell) return
    const width = parseFloat(shell.style.width)
    const height = parseFloat(shell.style.height)
    const minHeight = collapsedHeight(group) || 30
    const bounds = {}
    if (Number.isFinite(width) && width < MIN_FLOAT_WIDTH - 0.5) {
        bounds.width = MIN_FLOAT_WIDTH
    }
    if (Number.isFinite(height) && height < minHeight - 0.5) {
        bounds.height = minHeight
    }
    if ('width' in bounds || 'height' in bounds) {
        overlay.setBounds(bounds)
    }
}

const FLOAT_HEIGHT_SLACK = 12
const lastExpandedHeight = new WeakMap()
const rememberExpandedHeight = group => {
    const shell = floatingShell(group)
    const height = shell ? parseFloat(shell.style.height) : NaN
    if (Number.isFinite(height) && height > (collapsedHeight(group) || 30) + FLOAT_HEIGHT_SLACK) {
        lastExpandedHeight.set(group, height)
    }
}
const normalizePackupByHeight = (overlay, group) => {
    const shell = floatingShell(group)
    const height = shell ? parseFloat(shell.style.height) : NaN
    if (!Number.isFinite(height)) return
    const minHeight = collapsedHeight(group) || 30
    const { packup } = group.getParams()
    const collapsed = !!packup?.isPackup
    const actionContainer = group.header.rightActionsContainer
    if (collapsed && height > minHeight + FLOAT_HEIGHT_SLACK) {
        group.setParams({ packup: undefined })
        actionContainer?.classList.add('bb-up')
        group.panels.forEach(panel => panel.view.content.element.classList.remove('bb-overflowHidden'))
    }
    else if (!collapsed && height <= minHeight + FLOAT_HEIGHT_SLACK) {
        const restore = lastExpandedHeight.get(group)
        group.setParams({ packup: { isPackup: true, height: Number.isFinite(restore) ? restore : 460 } })
        actionContainer?.classList.remove('bb-up')
        group.panels.forEach(panel => panel.view.content.element.classList.add('bb-overflowHidden'))
    }

    if (group.getParams()?.packup?.isPackup && height > minHeight && height <= minHeight + FLOAT_HEIGHT_SLACK) {
        setFloatingHeight(overlay, group, minHeight)
    }
}
const observeOverlayChange = (overlay, group) => {
    let clamping = false
    overlay.onDidChange(() => {
        if (clamping) return
        clamping = true
        try {
            clampFloatingSize(overlay, group)
        }
        finally {
            clamping = false
        }
    })

    clampFloatingSize(overlay, group)
    rememberExpandedHeight(group)

    overlay.onDidChangeEnd(() => {
        rememberExpandedHeight(group)
        normalizePackupByHeight(overlay, group)
        saveConfig(group.api.accessor)
    })
}
const observeFloatingGroupLocationChange = group => {
    const dockview = group.api.accessor
    group.api.onDidLocationChange(e => {
        if (e.location.type == 'grid') {
            setTimeout(() => {
                const originalGroup = findOriginGroup(group)
                if (originalGroup) {
                    dockview.params.reset = true
                    dockview.removeGroup(originalGroup)
                    dockview.params.reset = false
                    saveConfig(dockview)
                }

                group.header.rightActionsContainer.classList.remove('bb-float')
                group.header.rightActionsContainer.classList.remove('bb-pin')
                reRenderActionStates(group)
            }, 0)
            group.header.rightActionsContainer.classList.add('bb-pin')
        }
    })
}
const getFloatingId = id => {
    const arr = id.split('_')
    return arr.length == 1 ? id + '_floating' : arr[0]
}

const floatingShell = group => group.element.closest('.dv-resize-container')

const floatingOverlay = group => group.api.accessor.floatingGroups?.find(f => f.group === group)?.overlay

const collapsedHeight = group => {
    const shell = floatingShell(group)
    const titlebar = shell?.querySelector('.dv-floating-titlebar')
    return (titlebar?.offsetHeight || 0) + (group.header.element.offsetHeight || 30)
}

const floatingSize = group => {
    const shell = floatingShell(group)
    const width = shell ? parseFloat(shell.style.width) : NaN
    const height = shell ? parseFloat(shell.style.height) : NaN
    return {
        width: Number.isFinite(width) ? width : group.width,
        height: Number.isFinite(height) ? height : group.height
    }
}

const setFloatingHeight = (overlay, group, height) => {
    const shell = floatingShell(group) ?? group.element.parentElement
    if (!shell) return
    if (!overlay) {
        shell.style.height = `${height}px`
        return
    }
    const host = shell.parentElement
    const rect = shell.getBoundingClientRect()
    const hostRect = host?.getBoundingClientRect()

    if (!(rect.width > 0) || !hostRect || !(hostRect.width > 0 || hostRect.height > 0)) {
        overlay.setBounds({ height })
        return
    }
    overlay.setBounds({ top: rect.top - hostRect.top, height })
}

const dock = group => {
    if (isLocked(group)) return;
    const dockview = group.api.accessor
    const originGroup = findOriginGroup(group)
    if (!originGroup) return
    dockview.setVisible(originGroup, true)
    originGroup.header.rightActionsContainer.classList.remove('bb-maximize')
    originGroup.element.parentElement.classList.remove('bb-maximize')
    const { rect = {} } = group.getParams()
    const inset = (floatingShell(group) ?? group.element.parentElement).style.inset.split(' ').map(item => isNaN(parseFloat(item)) ? item : parseFloat(item))
    if (!rect.isMaximized) {
        const size = floatingSize(group);
        rect.width = size.width;
        rect.height = size.height;
        rect.position = {};
        ;['top', 'right', 'bottom', 'left'].forEach((key, index) => {
            if (typeof inset[index] == 'number') {
                rect.position[key] = inset[index]
            }
        })
    }
    rect.isMaximized = false
    group.setParams({ rect })
    dockview.moveGroup({
        from: { group: group },
        to: { group: originGroup, position: 'center' }
    })
    // originGroup was an empty placeholder while floated; its deferred action buttons need re-rendering now it is filled.
    reRenderActionStates(originGroup)
    saveConfig(dockview)
}

const down = (group, actionContainer) => {
    const shell = floatingShell(group) ?? group.element.parentElement
    const overlay = floatingOverlay(group)
    const { packup } = group.getParams()
    const expand = !!packup?.isPackup

    const setHeight = height => setFloatingHeight(overlay, group, height)
    const current = parseFloat(shell.style.height)

    if (expand) {
        group.setParams({ packup: { ...packup, isPackup: false } })
        setHeight(packup.height || 460)
        actionContainer.classList.add('bb-up');
        group.panels.forEach(panel => panel.view.content.element.classList.remove('bb-overflowHidden'))
    }
    else {
        group.setParams({ packup: { isPackup: true, height: Number.isFinite(current) ? current : 460 } });
        setHeight(collapsedHeight(group))
        actionContainer.classList.remove('bb-up')
        group.panels.forEach(panel => panel.view.content.element.classList.add('bb-overflowHidden'))
    }

    saveConfig(group.api.accessor)
}

const closeEdgeGroup = (dockview, group) => {
    const position = group.model.location.position
    ;[...group.panels].forEach(panel => panel.api.close())
    if (dockview.getEdgeGroup(position)) {
        dockview.removeEdgeGroup(position)
    }
}

const close = group => {
    if (isLocked(group)) return
    const dockview = group.api.accessor
    if (group.model.location.type == 'edge') {
        closeEdgeGroup(dockview, group)
        saveConfig(dockview)
        return
    }
    group.api.close()
}

const floatingMaximize = group => {
    const parentEle = floatingShell(group) ?? group.element.parentElement
    const { width: maxWidth, height: maxHeight } = group.api.accessor;
    const inset = parentEle.style.inset.split(' ').map(item => isNaN(parseFloat(item)) ? item : parseFloat(item))
    const rect = {
        ...floatingSize(group),
        isMaximized: true,
        position: {}
    }
        ;['top', 'right', 'bottom', 'left'].forEach((key, index) => {
            if (typeof inset[index] == 'number') {
                rect.position[key] = inset[index]
            }
        })
    group.setParams({ rect })

    const bounds = { left: 0, top: 0, width: maxWidth, height: maxHeight }
    const overlay = floatingOverlay(group)
    if (overlay) overlay.setBounds(bounds)
    else {
        parentEle.style.left = 0;
        parentEle.style.top = 0;
        parentEle.style.width = `${maxWidth}px`;
        parentEle.style.height = `${maxHeight}px`;
    }
}

const floatingExitMaximized = group => {
    const parentEle = floatingShell(group) ?? group.element.parentElement
    const { rect = {} } = group.getParams()
    const { position = {} } = rect
    const { top, right, bottom, left } = position

    const bounds = { width: rect.width, height: rect.height }
    ;['top', 'right', 'bottom', 'left'].forEach(key => {
        if (typeof position[key] == 'number') bounds[key] = position[key]
    })
    const overlay = floatingOverlay(group)
    if (overlay) overlay.setBounds(bounds)
    else {
        parentEle.style.inset = [top, right, bottom, left]
            .map(item => typeof item == 'number' ? (item + 'px') : 'auto').join(' ')
        parentEle.style.width = `${rect.width}px`;
        parentEle.style.height = `${rect.height}px`;
    }
    group.setParams({ rect: { ...rect, isMaximized: false } })
}

export { onAddGroup, addGroupWithPanel, toggleLock, disposeGroup, closeEdgeGroup, observeFloatingGroupLocationChange, observeOverlayChange, onMaximizedGroupChange, unpinFromEdge, refreshActionStates, isLocked };
