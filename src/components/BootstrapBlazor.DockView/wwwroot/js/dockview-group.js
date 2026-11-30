import { getIcons, getIcon } from "./dockview-icon.js"
import { deleteInvisiblePanel, findContentFromPanels, syncLoadTabs } from "./dockview-panel.js"
import { saveConfig } from "./dockview-config.js"
import { markFirstVisibleElement } from "./dockview-utils.js"
import EventHandler from '../../BootstrapBlazor/modules/event-handler.js'

// wrapper 自建浮窗组不会触发 onDidAddGroup，需与 core 组共用此初始化。
const initGroup = group => {
    const dockview = group.api.accessor;

    group.header.onDrop(() => {
        saveConfig(dockview)
    })
    group.model.contentContainer.dropTarget.onDrop(() => {
        saveConfig(dockview);
        markFirstVisibleElement(group)
    })
    // 集合 = 每个组的 activePanel（不按可见性过滤，§9.11.7）；可见性事件负责关闭最后面板后的收缩。
    group.api.onDidVisibilityChange(() => syncLoadTabs(dockview))
    group.api.onDidActivePanelChange(() => syncLoadTabs(dockview))
    // edge 组的 tab 点击拦截由 dockview-autohide.js 的模块负责（onDidAddGroup 时挂 capture 监听）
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
// 浮窗的配对来源组（id 约定 <origin>_floating）。兜底浮窗没有对应组，dock/pin 无处可回。
const findOriginGroup = group => {
    const key = getOriginBase(group.id)
    return group.api.accessor.groups.find(g => g.id !== group.id && getOriginBase(g.id) === key)
}
// 边条 id 与来源组无派生关系，按条内面板的 edgeOrigin 反查。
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
    // 组被钉起后原网格组只剩隐藏空占位：补回跟随边条表示；edgeOrigin 必须写入，否则取消钉起会分到新建组。
    if (!group || group.panels.length === 0) {
        const edgeGroup = findEdgeGroupByOrigin(dockview, panel.groupId)
        if (edgeGroup) {
            group = edgeGroup
            panel.params = { ...panel.params, edgeOrigin: getOriginBase(panel.groupId) }
        }
    }
    // 钉起期间从边条删除的面板：取消钉住后边条组已销毁，回它钉起前的原占位组（而不是新建浮窗）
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
        // 过滤异常尺寸：边条（收起态）宽约 35px、或未布局环境，都不能当作浮窗尺寸
        const validPosition = (currentPosition?.width ?? 0) >= 120 && (currentPosition?.height ?? 0) >= 80
        const floatingGroupRect = validPosition
            ? { width: currentPosition.width, height: currentPosition.height, position: { top: currentPosition.top, left: currentPosition.left } }
            : ((rect?.width ?? 0) > 0
                ? rect
                : { width, height: packup?.isPackup ? packup.height : height, position: { left, top } })
        dockview.addFloatingGroup(group, { ...floatingGroupRect, skipRemoveGroup: true })
        const overlay = dockview.floatingGroups.find(fg => fg.group.id == group.id).overlay
        observeOverlayChange(overlay, group)
        // 兜底浮窗没有占位可删，整组拖回网格时同样要清理浮窗态（见 observeFloatingGroupLocationChange）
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

    // 面板集合变了，动作按钮显隐/锁定态取 every/some，需重算。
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
    // Edge groups are structural: no float / no maximize, but pin must stay reachable (that's "取消钉住")
    const isEdge = group.model.location.type == 'edge'
    // 兜底浮窗（原组已销毁）没有回舱目标，dock/pin 会空转；用户可直接拖回网格组
    const noOrigin = group.model.location.type == 'floating' && !findOriginGroup(group)
    actionContainer.classList.toggle('bb-no-origin', noOrigin)
    // bb-show-lock only gates the button; apply the lock STATE regardless so a locked group stays locked when showLock=false.
    actionContainer.classList.toggle('bb-show-lock', !!showLock(dockview, group))
    if (isLocked(group)) {
        toggleLock(group, actionContainer, true, false)
    }
    // 边缘组必须始终留一个"取消钉住"的入口，否则面板可能被永久钉死在侧边
    const showPinButton = isEdge || !!(showPin(dockview, group) && showFloat(dockview, group) && !noOrigin)
    actionContainer.classList.toggle('bb-show-pin', showPinButton)
    if (showPinButton) {
        // toggle 而非 add：组在网格/浮窗/边条之间迁移时会带着旧类，必须清掉
        actionContainer.classList.toggle('bb-pin', getPinState(group));
        // 与 canPin 同口径（锁定 / 钉起后无网格组）
        toggleIconDisabled(actionContainer, '.bb-dockview-control-icon-pin, .bb-dockview-control-icon-pushpin', !canPin(group))
    }
    // 已最大化/浮起时保留退出入口，避免隐藏后无法恢复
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
            // 与其它结构操作同一锁定口径
            toggleIconDisabled(actionContainer, '.bb-dockview-control-icon-dock', isLocked(group))
        }
        // 与 canFloat 同口径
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
    // pin/pushpin 两图标共存，需 querySelectorAll；undefined 会退化成无 force 切换，需 !!disabled
    actionContainer.querySelectorAll(selector).forEach(icon => icon.classList.toggle('bb-disabled', !!disabled))
}

// 结构变化后重算全组按钮态；微任务合并批量 mutation
const refreshActionStates = dockview => {
    if (!dockview?.params || dockview._isDisposed) return
    if (dockview.params.actionStatesPending) return
    dockview.params.actionStatesPending = true
    queueMicrotask(() => {
        dockview.params.actionStatesPending = false
        if (dockview._isDisposed) return
        dockview.groups.forEach(reRenderActionStates)
        // 纯前端事件供 peek 同步；不回 C#，防 IsLock 经 update 回灌重锁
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
    // 已钉起 = 边缘组。网格组/浮窗都是"可钉起"态（空心图钉），边条是"已钉起"（实心图钉）
    return group.model.location.type == 'edge'
}

const getLockState = (dockview, group) => {
    if (group.locked) return true;
    const { options } = dockview.params;
    return group.panels.every(p => p.params.isLock == null)
        ? options.lock
        : group.panels.some(p => p.params.isLock === true);
}

// 结构操作统一判定：组锁 / 全局锁 / 面板级 isLock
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
        // 浮窗最大化状态由 rect 记录，不是 panel.params.isMaximized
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

    // core 的 tab 关闭（× / Delete·Backspace）直接 panel.api.close()，无 locked 守卫，捕获阶段拦；
    // × 排除 C# 标题栏的 .bb-dockview-item-title-icon；EventHandler 注册表不自动清理，off 挂到 group disposables
    const header = group.header.element
    const guards = [
        ['click', '.dv-default-tab-action:not(.bb-dockview-item-title-icon)', e => {
            const panel = panelOfTab(e.delegateTarget.closest('.dv-tab'))
            if (isClosable(panel) && !isLocked(group)) return
            e.preventDefault()
            e.stopPropagation()
        }],
        ['keydown', '.dv-tab', e => {
            // 与 core 同口径：仅 tab 本身聚焦时响应，避免误伤输入框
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

// 钉起 = 把组搬到官方 Edge Group。折叠/展开、竖排 tab 切换、尺寸与折叠状态的序列化全交给 dockview。
const EDGE_PREFIX = 'bb-edge-'
// 边条展开后的默认宽度 / 可拖到的最小尺寸（peek 浮层同用这个下限，见 dockview-autohide.js）
const EDGE_INITIAL_SIZE = 300
const EDGE_MIN_SIZE = 180

const findEdgeGroup = (dockview, position) =>
    dockview.groups.find(g => g.model.location.type == 'edge' && g.model.location.position == position)

// 钉起选边：组中心落在结构区左半边就左、右半边就右，正好在中线取左（就近吸附的直觉）
const getEdgeSide = group => {
    const dockview = group.api.accessor
    const root = dockview.gridview?.element ?? dockview.element
    if (!root) return 'left'
    const rect = group.element.getBoundingClientRect()
    const rootRect = root.getBoundingClientRect()
    if (!(rect.width > 0) || !(rootRect.width > 0)) {
        // 无布局环境（如尚未渲染/隐藏）：退化为"贴右缘 → 右，否则左"
        const left = group.element.offsetLeft
        const width = group.element.offsetWidth
        return left > 0 && Math.abs(left + width - root.offsetWidth) <= 1 ? 'right' : 'left'
    }
    return rect.left + rect.width / 2 <= rootRect.left + rootRect.width / 2 ? 'left' : 'right'
}

const pinToEdge = group => {
    const dockview = group.api.accessor
    // edge 图钉 = 取消钉起（锁守卫在 unpinFromEdge）
    if (group.model.location.type == 'edge') return unpinFromEdge(group)
    // 与按钮禁用态同口径
    if (!canPin(group)) return

    // 浮窗先落回网格（复用 dock 的已验证路径），之后按网格组处理
    let floatingSide
    if (group.model.location.type == 'floating') {
        // 只认 wrapper 自己建的浮窗（id 约定 <origin>_floating）；对不上就不钉，避免留下空浮窗
        const origin = findOriginGroup(group)
        if (!origin) return
        // 选边用浮窗"当前所在位置"（回仓后它的位置就不代表用户意图了）
        floatingSide = getEdgeSide(group)
        dock(group)
        group = origin
        if (group.model.location.type != 'grid') return
    }
    if (group.panels.length == 0) return

    const position = floatingSide ?? getEdgeSide(group)
    const originId = group.id
    // 旧布局里的边条宽度只是展示参数，不再参与钉起；统一用默认初始宽度
    const initialSize = EDGE_INITIAL_SIZE

    let edgeGroup = findEdgeGroup(dockview, position)
    if (!edgeGroup) {
        dockview.addEdgeGroup(position, {
            id: `${EDGE_PREFIX}${position}`,
            initialSize,
            minimumSize: EDGE_MIN_SIZE,
            collapsedSize: 35,
            // auto-hide 工具窗模式：收起条点 tab = peek 浮层（不挤占网格），只有浮层的 pin 才展开停靠
            autoHide: true,
            // 空了整条移除（任意方式清空）
            autoReveal: true
        })
        edgeGroup = findEdgeGroup(dockview, position)
    }
    if (!edgeGroup) return

    const panels = [...group.panels]
    // 搬的过程中 core 会依次激活，搬完定稿回原来的 active（同 createFloatingGroup）。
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

    // 网格组留一个隐藏的空占位，取消钉住时原位还原
    dockview.setVisible(group, false)
    reRenderActionStates(group)

    // 钉起默认收起（有内容后 edge 组会自己展开，所以搬完再收一次）
    edgeGroup.api.collapse()
    reRenderActionStates(edgeGroup)
    saveConfig(dockview)
}

// 取消钉住。originId 有值时只返还该来源组的面板（VS 语义：按钉起时的分组取消）；
// 不传则返还整条边条（展开态边条上的组级图钉走这条）。
const unpinFromEdge = (group, originId) => {
    const dockview = group.api.accessor
    // 锁定：组头图钉与 peek 图钉共用
    if (isLocked(group)) return
    const position = group.model.location.position
    const panels = [...group.panels]
    if (panels.length == 0) {
        dockview.removeEdgeGroup(position)
        saveConfig(dockview)
        return
    }

    // 边条激活的面板跟着回原组；多来源组时只保它所属那组，其余保持 core 默认。
    const activePanel = group.activePanel

    // 边缘组可能收了多个来源组的面板：按 edgeOrigin 分组，各自搬回原来的占位组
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
            // 占位组没了（例如换了布局）：在对应侧新建一个网格组兜底，多个来源共用这一个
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
    // 最大化/还原后按当前 Show 选项重算入口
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
    // 边缘组是布局结构，官方明确不支持浮动/最大化
    if (group.model.location.type == 'edge') return false;
    const dockview = group.api.accessor;
    if (countGridGroupsWithPanels(dockview) <= 1) return false;
    if (group.element.closest('.dv-resize-container')) return
    if (group.element.querySelector('.dv-resize-container')) return
    return true
}

// 与 canFloat 同不变量：钉起后仍须留有网格组（edge 图钉=取消钉起，不受限）
const canPin = group => {
    if (isLocked(group)) return false
    const type = group.model.location.type
    if (type == 'edge') return true
    if (group.panels.length == 0) return false
    if (type == 'floating' && !findOriginGroup(group)) return false
    const dockview = group.api.accessor
    const count = countGridGroupsWithPanels(dockview)
    // 浮窗先停靠回原组，count+1 计入
    return type == 'floating' ? count + 1 > 1 : count > 1
}

const createFloatingGroup = (group, rect) => {
    const dockview = group.api.accessor
    let floatingGroup
    // 整组浮起期间保持 active 内容，不按失活落叶/重发 loadTabs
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
// 浮窗尺寸下限。core 的 Overlay.MINIMUM_WIDTH/HEIGHT 是私有常量 20；我们又为"能拖出容器"把
// minimumInViewportWidth/Height 设成 -10000，一旦左/上缘出界（left < 0）下限就被整个废掉、能压到 0。
// 这里按语义补回来：宽度 200（网格面板最小 100，但标题栏还要摆 ≡/图钉/最大化/关闭，摆不下）；
// 高度对齐标题栏 —— down 的语义就是"收到只剩一条标题栏"。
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
// 高度语义归一化，两个方向共用容差 12（手柄松开前常带几像素惯性，4 太紧）：
//   收起态被拖高 → 展开（清 packup、图标回 bb-up、取消内容裁剪）
//   展开态被压到标题栏 → 收起（补齐 down 的整套状态）
// 只改几何不改状态会错位（看着收起了、图标还停在展开，点一下先收起再展开）。
// 再展开取最近一次稳定的展开高度（onDidChangeEnd 记），没记录退回 down 的默认 460。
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
    // 最终是收起态就把残余像素抹平到标题栏（含"本来就收起、又被轻拖几像素"），免得留半截被裁的内容
    if (group.getParams()?.packup?.isPackup && height > minHeight && height <= minHeight + FLOAT_HEIGHT_SLACK) {
        setFloatingHeight(overlay, group, minHeight)
    }
}
const observeOverlayChange = (overlay, group) => {
    // 缩放中实时兜底：setBounds 会再触发一次 onDidChange，用 clamping 挡掉这层重入，
    // 免得和 core 的 pointermove 互相打架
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
    // 旧布局里存下来的浮窗可能本来就小于下限，挂上监听时先校正一次
    clampFloatingSize(overlay, group)
    rememberExpandedHeight(group)
    // 浮窗拖动/缩放结束：高度语义归一化 + 保存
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
                // 排除自身：浮窗落回网格后 id 可能已无 _floating 后缀，按前缀匹配会命中自己
                const originalGroup = findOriginGroup(group)
                if (originalGroup) {
                    dockview.params.reset = true
                    dockview.removeGroup(originalGroup)
                    dockview.params.reset = false
                    saveConfig(dockview)
                }
                // 落回网格后它就是普通网格组（兜底浮窗没有占位可删）：清浮窗态并重算按钮，避免 bb-no-origin/pin 残留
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

// 8.x 的浮窗组不再直接挂在 .dv-resize-container 下，中间多了内部网格：
//   groupview ← .dv-view ← .dv-view-container ← .dv-split-view-container ← … ← .dv-grid-view ← .dv-resize-container
// 5.x 里 parentElement 就是外壳；8.x 直接写会落到内层 .dv-view 上（窗口不动、内容被挤到右下角）。
// 浮窗几何一律走这个 helper。
const floatingShell = group => group.element.closest('.dv-resize-container')

// 浮窗尺寸以"外壳自身的 style.width/height"为准 —— core 定位/缩放写的就是这两个值。
// 旧代码用 group.width + 2（5.x 补 1px 边框×2），8.x 外壳已 border:none ⇒ 每次最大化/还原窗口涨 2px。
const floatingOverlay = group => group.api.accessor.floatingGroups?.find(f => f.group === group)?.overlay

// 收起高度 = 顶部拖动条（启用 floatingGroupDragHandle:'titlebar' 时才有，22px）+ 头部高度。
// 老代码只算头部（30），一旦切回 titlebar 模式，30px 装不下 22+30 ⇒ tab 条被压成 8px。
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

// 只改高度时必须把「上边」钉住：setBounds({height}) 会沿用当前锚定边（浮窗拖到下半区后是 bottom），
// 高度就从顶部缩、标题栏整块往下跳。做法是把当前 rect 相对宿主的 top 连同 height 一起写。
const setFloatingHeight = (overlay, group, height) => {
    // 找不到外壳时退回 parentElement（与 down() 一致）：宁可写错一层，也别让 down 静默失效。
    const shell = floatingShell(group) ?? group.element.parentElement
    if (!shell) return
    if (!overlay) {
        shell.style.height = `${height}px`
        return
    }
    const host = shell.parentElement
    const rect = shell.getBoundingClientRect()
    const hostRect = host?.getBoundingClientRect()
    // 无布局环境（rect 全 0）时退回只写高度，交给核心按当前锚定边处理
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
    // 走 Overlay.setBounds（core 自己的拖动/缩放路径）：锚定归一化与 clamp 都由它处理，不用手算 bottom；
    // 但"上边为基准"要自己带上（见 setFloatingHeight）。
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
    // 不禁用高度手柄：收起状态下拖高 = 想展开，由 observeOverlayChange 的归一化清掉 packup，只留一个真相
    saveConfig(group.api.accessor)
}

// 边缘组是布局结构：先逐个关面板（每个都要触发 visibleChanged），再整条摘掉，
// 否则会留下一条没有面板的空边条。官方 removeGroup 没有 edge 分支，这里是统一入口。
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
