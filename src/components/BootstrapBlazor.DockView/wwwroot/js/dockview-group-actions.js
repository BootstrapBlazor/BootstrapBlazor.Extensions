// Floating/edge group operations (float, dock, pin, peek, packup, maximize) and header action-button state.
import { saveConfig } from "./dockview-config.js"

const DEFAULT_FLOATING_WIDTH = 500
const DEFAULT_FLOATING_HEIGHT = 460

// Default geometry for a new floating group; callers keep their own rect/currentPosition priority.
const defaultFloatingRect = (dockview, packup) => {
    const width = dockview.width > DEFAULT_FLOATING_WIDTH ? DEFAULT_FLOATING_WIDTH : (dockview.width - 10)
    const height = dockview.height > DEFAULT_FLOATING_HEIGHT ? DEFAULT_FLOATING_HEIGHT : (dockview.height - 10)
    return {
        width,
        height: packup?.isPackup ? packup.height : height,
        position: { left: (dockview.width - width) / 2, top: (dockview.height - height) / 2 }
    }
}

const getOriginKey = id => id.split('_')[0]

// Map a grid group id to its floating counterpart, and vice versa.
const getCounterpartFloatingGroupId = id => {
    const arr = id.split('_')
    return arr.length == 1 ? id + '_floating' : arr[0]
}

const findOriginGroup = group => {
    const key = getOriginKey(group.id)
    return group.api.accessor.groups.find(g => g.id !== group.id && getOriginKey(g.id) === key)
}

const findEdgeGroupByOrigin = (dockview, groupId) => {
    const originId = getOriginKey(groupId)
    return dockview.groups.find(g =>
        g.model.location.type === 'edge' &&
        g.panels.some(p => p.params?.edgeOrigin && getOriginKey(p.params.edgeOrigin) === originId)
    )
}

// Apply action-button visibility/state classes for one group.
const applyActionStates = (group, actionContainer) => {
    const dockview = group.api.accessor;
    // Empty group: `[].every()` is vacuously true so every show*() falls back to options defaults, wrongly showing
    // buttons that stick once re-filled. Defer until it has panels (re-rendered on insert in addPanelToExistingGroup).
    if (group.panels.length === 0) return;

    const isEdge = group.model.location.type == 'edge'

    const noOrigin = group.model.location.type == 'floating' && !findOriginGroup(group)
    actionContainer.classList.toggle('bb-no-origin', noOrigin)
    // bb-show-lock only gates the button; apply the lock STATE regardless so a locked group stays locked when showLock=false.
    actionContainer.classList.toggle('bb-show-lock', optionShown(dockview, group, 'showLock'))
    if (isLocked(group)) {
        applyGroupLock(group, actionContainer, true, false)
    }

    const showPinButton = isEdge || (optionShown(dockview, group, 'showPin') && optionShown(dockview, group, 'showFloat') && !noOrigin)
    actionContainer.classList.toggle('bb-show-pin', showPinButton)
    if (showPinButton) {
        actionContainer.classList.toggle('bb-pin', isEdgeGroup(group));

        toggleIconDisabled(actionContainer, '.bb-dockview-control-icon-pin, .bb-dockview-control-icon-pushpin', !canPin(group))
    }

    const showMaxButton = !isEdge && (optionShown(dockview, group, 'showMaximize') || !!isGroupMaximized(group))
    actionContainer.classList.toggle('bb-show-maximize', showMaxButton)
    if (showMaxButton && isGroupMaximized(group)) {
        setGroupMaximizeClass(group, true);
    }
    const showFloatButton = !isEdge && (optionShown(dockview, group, 'showFloat') || isFloatingGroup(group))
    actionContainer.classList.toggle('bb-show-float', showFloatButton)
    if (showFloatButton) {
        if (isFloatingGroup(group)) {
            actionContainer.classList.add('bb-float');

            toggleIconDisabled(actionContainer, '.bb-dockview-control-icon-dock', isLocked(group))
        }

        toggleIconDisabled(actionContainer, '.bb-dockview-control-icon-float', !canFloat(group))
    }
    applyPackupVisual(group, isFloatingGroup(group) && isFloatingPackup(group))
}

// Re-apply action buttons for one group after a move/action, including a filled empty placeholder.
const refreshGroupActionStates = group => {
    const actionContainer = group.header.element.querySelector('.dv-right-actions-container');
    if (actionContainer) applyActionStates(group, actionContainer);
}

const toggleIconDisabled = (actionContainer, selector, disabled) => {
    actionContainer.querySelectorAll(selector).forEach(icon => icon.classList.toggle('bb-disabled', !!disabled))
}

// A panel follows the DockView option when its own value is unset (null or missing).
const optionShown = (dockview, group, key) => {
    const { options } = dockview.params;
    return group.panels.every(panel => panel.params[key] == null)
        ? !!options[key]
        : group.panels.some(panel => panel.params[key] === true)
}
const isEdgeGroup = group => {
    return group.model.location.type == 'edge'
}

const isLocked = group => {
    if (group.locked) return true
    const { options } = group.api.accessor.params
    return group.panels.every(p => p.params.isLock == null)
        ? !!options.lock
        : group.panels.some(p => p.params.isLock === true)
}

const isFloatingGroup = (group) => {
    return group.model.location.type == 'floating'
}
const isFloatingPackup = (group) => !!group.getParams().packup?.isPackup

const isGroupMaximized = (group) => {
    const type = group.model.location.type
    return type === 'grid'
        ? group.api.isMaximized()
        // A floating group's maximize state is stored in rect.isMaximized.
        : (type === 'floating' ? group.getParams().rect?.isMaximized === true : false)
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
        dockGroup(group)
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
    refreshGroupActionStates(group)

    edgeGroup.api.collapse()
    refreshGroupActionStates(edgeGroup)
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
        refreshGroupActionStates(target)
    })

    if (group.panels.length == 0 && dockview.getEdgeGroup(position)) {
        dockview.removeEdgeGroup(position)
    }
    saveConfig(dockview)
}

const applyGroupLock = (group, actionContainer, isLock, persist = true) => {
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

const floatGroup = (group, initGroup = () => {}) => {
    if (!canFloat(group)) return;
    const dockview = group.api.accessor
    const { rect, packup } = group.getParams()
    const floatingGroupRect = rect || defaultFloatingRect(dockview, packup)
    dockview.params.maximizing = true;
    try {
        group.api.isMaximized() && group.api.exitMaximized()
    }
    finally {
        dockview.params.maximizing = false;
    }
    createFloatingGroup(group, floatingGroupRect, initGroup)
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

const createFloatingGroup = (group, rect, initGroup = () => {}) => {
    const dockview = group.api.accessor
    let floatingGroup
    // Keep active content mounted while the whole group becomes a floating group.
    dockview.params.floatingTransition = true
    try {
        floatingGroup = dockview.createGroup({ id: getCounterpartFloatingGroupId(group.id) });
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
// Packup visual state: expanded shows the up icon, collapsed hides overflowing content.
const applyPackupVisual = (group, isPackup) => {
    group.header.rightActionsContainer?.classList.toggle('bb-up', isFloatingGroup(group) && !isPackup)
    group.panels.forEach(panel => panel.view.content.element.classList.toggle('bb-overflowHidden', isPackup))
}

const normalizePackupByHeight = (overlay, group) => {
    const shell = floatingShell(group)
    const height = shell ? parseFloat(shell.style.height) : NaN
    if (!Number.isFinite(height)) return
    const minHeight = collapsedHeight(group) || 30
    const { packup } = group.getParams()
    const collapsed = !!packup?.isPackup
    if (collapsed && height > minHeight + FLOAT_HEIGHT_SLACK) {
        group.setParams({ packup: undefined })
        applyPackupVisual(group, false)
    }
    else if (!collapsed && height <= minHeight + FLOAT_HEIGHT_SLACK) {
        const restore = lastExpandedHeight.get(group)
        group.setParams({ packup: { isPackup: true, height: Number.isFinite(restore) ? restore : DEFAULT_FLOATING_HEIGHT } })
        applyPackupVisual(group, true)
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
                    dockview.params.resetting = true
                    dockview.removeGroup(originalGroup)
                    dockview.params.resetting = false
                    saveConfig(dockview)
                }

                group.header.rightActionsContainer.classList.remove('bb-float')
                group.header.rightActionsContainer.classList.remove('bb-pin')
                refreshGroupActionStates(group)
            }, 0)
            group.header.rightActionsContainer.classList.add('bb-pin')
        }
    })
}

const floatingShell = group => group.element.closest('.dv-resize-container')
const floatingParent = group => floatingShell(group) ?? group.element.parentElement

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
    const shell = floatingParent(group)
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

const dockGroup = group => {
    if (isLocked(group)) return;
    const dockview = group.api.accessor
    const originGroup = findOriginGroup(group)
    if (!originGroup) return
    dockview.setVisible(originGroup, true)
    originGroup.header.rightActionsContainer.classList.remove('bb-maximize')
    originGroup.element.parentElement.classList.remove('bb-maximize')
    const { rect = {} } = group.getParams()
    const inset = floatingParent(group).style.inset.split(' ').map(item => isNaN(parseFloat(item)) ? item : parseFloat(item))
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
    refreshGroupActionStates(originGroup)
    saveConfig(dockview)
}

const toggleFloatingPackup = group => {
    const shell = floatingParent(group)
    const overlay = floatingOverlay(group)
    const { packup } = group.getParams()
    const expand = !!packup?.isPackup

    const setHeight = height => setFloatingHeight(overlay, group, height)
    const current = parseFloat(shell.style.height)

    if (expand) {
        group.setParams({ packup: { ...packup, isPackup: false } })
        setHeight(packup.height || DEFAULT_FLOATING_HEIGHT)
        applyPackupVisual(group, false)
    }
    else {
        group.setParams({ packup: { isPackup: true, height: Number.isFinite(current) ? current : DEFAULT_FLOATING_HEIGHT } });
        setHeight(collapsedHeight(group))
        applyPackupVisual(group, true)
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

const floatingMaximize = group => {
    const parentEle = floatingParent(group)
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
    const parentEle = floatingParent(group)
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

export { getOriginKey, findEdgeGroupByOrigin, defaultFloatingRect, pinToEdge, unpinFromEdge, closeEdgeGroup, floatGroup, dockGroup, toggleFloatingPackup, floatingMaximize, floatingExitMaximized, observeOverlayChange, observeFloatingGroupLocationChange, getCounterpartFloatingGroupId, isLocked, applyGroupLock, setGroupMaximizeClass, onMaximizedGroupChange, applyActionStates, refreshGroupActionStates };
