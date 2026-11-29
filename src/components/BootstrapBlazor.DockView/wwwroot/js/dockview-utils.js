import { DockviewComponent } from "./dockview-core.esm.js"
import { DockviewPanelContent } from "./dockview-content.js"
import { onAddGroup, addGroupWithPanel, toggleLock, observeFloatingGroupLocationChange, observeOverlayChange, onMaximizedGroupChange, refreshActionStates } from "./dockview-group.js"
import { onAddPanel, onRemovePanel, getPanelsFromOptions, findContentFromPanels, syncLoadTabs, updateCloseButton } from "./dockview-panel.js"
import { initDockviewFromConfig, saveConfig } from './dockview-config.js'
import { syncHiddenSash } from './dockview-extensions.js'
import './dockview-autohide.js'

// 浮窗拖拽护栏：可以拖出当前 dockview（嵌套是常态用法），但不能拖出浏览器视口。
// core 的 floatingGroupBounds 只能夹到容器，必须放开（负大值 = 不夹）；视口约束在公开钩子
// transformFloatingGroupDrag 里做（每帧在 setBounds 前跑，返回值覆盖 proposed 位置）。
const viewportSize = () => ({
    width: document.documentElement.clientWidth || window.innerWidth || 0,
    height: document.documentElement.clientHeight || window.innerHeight || 0
})
const keepFloatingInsideViewport = ({ group, proposed }) => {
    const shell = group.element?.closest('.dv-resize-container')
    const host = shell?.parentElement
    if (!host || !(proposed.width > 0) || !(proposed.height > 0)) return undefined
    const view = viewportSize()
    if (!(view.width > 0) || !(view.height > 0)) return undefined
    // 浮层坐标以宿主为原点，先量出宿主在视口里的位置再换算
    const rect = host.getBoundingClientRect()
    const minLeft = -rect.left
    const minTop = -rect.top
    const maxLeft = Math.max(minLeft, view.width - proposed.width - rect.left)
    const maxTop = Math.max(minTop, view.height - proposed.height - rect.top)
    const left = Math.min(Math.max(proposed.left, minLeft), maxLeft)
    const top = Math.min(Math.max(proposed.top, minTop), maxTop)
    if (left === proposed.left && top === proposed.top) return undefined
    return { left, top }
}

const cerateDockview = (el, options) => {
    const theme = options.theme || "dockview-theme-light";
    const template = el.querySelector('template');
    // C# 的 Renderer 枚举经 [JsonEnumConverter(true)] 序列化成 camelCase，默认值被 JsonIgnore 省略（undefined）。
    // 必须显式落成 onlyWhenVisible：core 的 ?? 兜底只作用于 defaultRenderer，而 postLayoutInit /
    // observePanelActiveChange 都是精确比较 'onlyWhenVisible'，undefined 会让按需加载断链。
    options.renderer ??= 'onlyWhenVisible';
    const dockview = new DockviewComponent(el, {
        parentElement: el,
        defaultRenderer: options.renderer,
        theme: {
            name: "bb-dockview",
            className: theme,
            dndOverlayMounting: 'absolute',
            dndPanelOverlay: 'group'
        },
        // 容器方向放开：允许拖出当前 dockview（嵌套场景必需，见 keepFloatingInsideViewport 注释）。
        // 注意不能传 0 或正数 —— 但凡给个非负值，core 就会把窗口夹在容器内，等于禁止出界。
        floatingGroupBounds: {
            minimumWidthWithinViewport: -10000,
            minimumHeightWithinViewport: -10000
        },
        // 视口方向由这里兜住：不允许整窗出浏览器视口
        transformFloatingGroupDrag: keepFloatingInsideViewport,
        // 8.x 默认会给浮窗加一条 22px 的空 FloatingTitleBar（纯拖拽条、无文字）；
        // 'tabbar' 恢复旧行为：不渲染该条，拖 tab 栏空白处移动窗口
        floatingGroupDragHandle: 'tabbar',
        createComponent: option => new DockviewPanelContent(option)
    });
    guardCollapsedSaveProportions(dockview);
    guardMaximizeExit(dockview);
    initDockview(dockview, options, template);
    promoteNestedPopupRoot(el, dockview);
    return dockview;
}

// 嵌套 DockView 的 popup anchor 挂自身 shell 时，浮窗拖出后下拉会被夹回；
// 提升到最外层 shell 只放宽夹取边界，坐标仍按点击位置计算。
const promoteNestedPopupRoot = (el, dockview) => {
    const parentHost = el.parentElement?.closest('.bb-dockview')
    if (!parentHost) return

    let topHost = parentHost
    for (let parent = parentHost.parentElement?.closest('.bb-dockview'); parent; parent = parent.parentElement?.closest('.bb-dockview')) {
        topHost = parent
    }

    const topShell = topHost.querySelector(':scope > .dv-shell') ?? topHost.querySelector('.dv-shell')
    const popup = dockview.popupService
    if (!topShell || !popup) return

    popup.updateRoot(topShell)
    // anchor 已搬走，销毁时清理，避免外层 shell 残留空节点
    popup.addDisposables({ dispose: () => popup._element?.remove() })
}

const guardMaximizeExit = dockview => {
    const gridview = dockview.gridview;
    if (!gridview) return;
    const proto = Object.getPrototypeOf(gridview);
    if (proto.__bbMaximizeExitGuard) return;
    proto.__bbMaximizeExitGuard = true;
    const original = proto.exitMaximizedView;
    proto.exitMaximizedView = function () {
        const dv = this._maximizedNode?.leaf?.view?.api?.accessor;
        if (!dv) return original.call(this);
        const prev = dv.params.maximizing;
        dv.params.maximizing = true;
        try { return original.call(this); }
        finally { dv.params.maximizing = prev; }
    };
}

const guardCollapsedSaveProportions = dockview => {
    const splitview = dockview.gridview?.root?.splitview;
    if (!splitview) return;
    const proto = Object.getPrototypeOf(splitview);
    if (proto.__bbCollapseGuard) return;
    proto.__bbCollapseGuard = true;
    const original = proto.saveProportions;
    proto.saveProportions = function () {
        if (this.size === 0 && this._proportions) return;
        original.call(this);
    };
}

const postLayoutInit = dockview => {
    if (dockview._isDisposed) {
        return
    }
    // 浮窗位置由 core 自己恢复（deserializeFloatingWindows → addFloatingGroup，getAnchoredBox 连锚定边
    // 一起还原；8.9.0 的 setBounds 还有 hasLayout 早退，rect 为 0×0 时不反写位置）。5.1.0 时代必须在这里
    // 再贴一次 style.inset 的两个理由都已修好，留着反而绕过 Overlay 的锚定归一化/clamp。
    dockview.floatingGroups.forEach(fg => {
        observeOverlayChange(fg.overlay, fg.group)
        observeFloatingGroupLocationChange(fg.group)
    })

    // 刷新恢复（fromJSON）不走组件级 setVisible ⇒ first-visible 要补一遍，否则隐藏占位列在最左时，
    // 右侧可见视图会多一条前导分隔线。fromJSON 在 initDockviewFromConfig 里同步执行完（事件已 fire），
    // 订阅只能接住"运行时再次 fromJSON"，所以先直接补一次。
    dockview.groups.forEach(group => markFirstVisibleElement(group))

    // 隐藏占位列边界的 sash 不可拖：立即算一次；之后每次布局变化（含钉起/取消、刷新恢复后的首帧）
    // 用 rAF 去重再算一次，保证 sash 位置变动后标记跟得上。
    syncHiddenSash(dockview)

    // 组件级订阅只注册一次：postLayoutInit 每次 reset 都会重跑，不能在这里重复订阅
    if (!dockview.params.layoutEventsInited) {
        dockview.params.layoutEventsInited = true
        dockview.onDidLayoutFromJSON(() => {
            dockview.groups.forEach(group => markFirstVisibleElement(group))
        })
        let pendingSashSync = false
        // onDidLayoutChange 是网格基类的必存在实例属性（baseComponentGridview），不需要可选链：
        // 真写成 ?. 反而会在它缺失时静默失效，sash 标记再也不更新。
        dockview.onDidLayoutChange(() => {
            if (pendingSashSync) return
            pendingSashSync = true
            requestAnimationFrame(() => {
                pendingSashSync = false
                if (!dockview._isDisposed) syncHiddenSash(dockview)
            })
        })
    }

    dockview.params.inited = true;

    queueMicrotask(() => {
        if (dockview._isDisposed) {
            return
        }
        dockview.params.invisiblePanels?.forEach(p => {
            dockview._panelVisibleChanged?.fire({ key: p.params.key, status: false });
        })
        dockview.panels.forEach(panel => {
            if (panel.params.visible) {
                dockview._panelVisibleChanged?.fire({ key: panel.params.key, status: true });
            }
            else {
                panel.group.model.closePanel(panel)
            }
        })

        syncLoadTabs(dockview)
        dockview._initialized?.fire();
    })
}

const initDockview = (dockview, options, template) => {
    dockview.params = { panels: [], options, template, layoutSeq: 0 };
    dockview.init = function (options) {
        initDockviewFromConfig(this, options);
        postLayoutInit(this);
    }

    dockview.switchTheme = theme => {
        if (!theme) return;
        // C# 完整类名 / document 短名都接受
        const themeName = theme.startsWith('dockview-theme-') ? theme : `dockview-theme-${theme}`;
        if (dockview.options.theme.className !== themeName) {
            dockview.options.theme.className = themeName;
            dockview.updateTheme();
        }
    }

    dockview.update = options => {
        const oldOptions = dockview.params.options;
        dockview.params.options = { ...options, renderer: options.renderer || 'onlyWhenVisible' };

        if (oldOptions.lock !== options.lock) {
            toggleGroupLock(dockview, options);
        }
        if (oldOptions.theme !== options.theme) {
            dockview.switchTheme(options.theme);
        }

        if (options.layoutConfig) {
            dockview.reset(dockview.params.options);
        }
        else {
            // 用归一化后的 options：原始值可能缺 renderer（C# 默认枚举被省略），会漏掉面板级 always 归一化
            toggleComponent(dockview, dockview.params.options);
        }
    }

    dockview.reset = options => {
        const previousOptions = dockview.params.options;
        dockview.params.options = { ...options, renderer: options.renderer || 'onlyWhenVisible' };
        // reset 也用于公共 Reset(options)：主题变化必须在这里应用，否则后续 update 会跳过。
        if (previousOptions?.theme !== dockview.params.options.theme) {
            dockview.switchTheme(dockview.params.options.theme);
        }
        dockview.params.inited = false;
        dockview.params.reset = true;
        dockview.params.layoutSeq++;
        try {
            dockview.init(dockview.params.options);
        }
        finally {
            dockview.params.reset = false;
        }
    }

    dockview.switchLayout = options => {
        dockview.reset(options);
    }

    dockview.onDidRemovePanel(onRemovePanel);

    dockview.onDidAddPanel(onAddPanel);

    dockview.onDidAddGroup(onAddGroup);

    // 结构变更都由 core mutation() 收口，onDidMutateLayout 每次恰好一次（拖动期间组件级事件被吞），
    // 按钮态统一在这里重算，其余入口不重复刷新。
    dockview.onDidMutateLayout(() => refreshActionStates(dockview));

    dockview.onDidMaximizedGroupChange(onMaximizedGroupChange);

    dockview.onWillDragPanel(event => {
        if (event.panel.group.locked) {
            event.nativeEvent.preventDefault()
        }
    })

    dockview.onWillDragGroup(event => {
        if (event.group.locked) {
            event.nativeEvent.preventDefault()
        }
    })

    dockview.gridview.onDidChange(event => {
        dockview._groupSizeChanged?.fire()
        saveConfig(dockview)
    })

    dockview.onDidActivePanelChange(() => {
        saveConfig(dockview)
    })

    let movePanelTimer = null
    dockview.onDidMovePanel(() => {
        if (movePanelTimer) return
        movePanelTimer = setTimeout(() => {
            movePanelTimer = null
            if (dockview._isDisposed) return
            saveConfig(dockview)
        }, 0)
    })

    // 8.x 起 rootDropTarget 移入 rootDropTargetService（模块注册表），事件仍是 onDrop
    dockview._rootDropTargetService?.onDrop(() => {
        saveConfig(dockview)
    })

    dockview.init(options);
}

const cleanUndefined = (obj) => Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v != null)
);

const toggleComponent = (dockview, options) => {
    const optionsPanels = getPanelsFromOptions(options);
    const panels = optionsPanels.filter(p => p.params.visible);
    const localPanels = dockview.panels;
    panels.forEach(p => {
        const pan = findContentFromPanels(localPanels, p);
        if (pan === void 0) {
            const existingPanel = findContentFromPanels(dockview.params.invisiblePanels, p);
            const panel = existingPanel ?
                {
                    ...existingPanel,
                    ...cleanUndefined(p),
                    params: { ...existingPanel.params, ...cleanUndefined(p.params) }
                } : p;
            const groupPanels = panels.filter(p1 => p1.params.parentId == p.params.parentId);
            let indexOfOptions = groupPanels.findIndex(p => p.params.key == panel?.params.key);
            indexOfOptions = indexOfOptions == -1 ? 0 : indexOfOptions;
            addGroupWithPanel(dockview, panel, panels, indexOfOptions);
        }
        else {
            if (pan.title !== p.title) {
                pan.setTitle(p.title)
            }
            pan._params = {
                ...pan.params,
                ...p.params
            }
            updateCloseButton(pan)
        }
    })

    localPanels.forEach(item => {
        let pan = findContentFromPanels(panels, item);
        if (pan === void 0) {
            item.group.delPanelIndex = item.group.panels.findIndex(p => p.params.key == item.params.key);
            const group = item.group;

            const moveToTemplate = optionsPanels.some(p => p.params.key == item.params.key);
            group.model.closePanel(item, false, moveToTemplate);

            if (group.panels.length === 0) {
                dockview.setVisible(group, false)
            }
        }
    })

    // Show*/showClose 只改面板参数无 mutation，这里统一重算
    refreshActionStates(dockview)
}

const toggleGroupLock = (dockview, options) => {
    dockview.groups.forEach(group => {
        toggleLock(group, group.header.rightActionsContainer, options.lock)
    })
    // refreshActionStates 重算并派发前端事件（peek 同步）；不回调 C#，防 IsLock 回灌重锁
    refreshActionStates(dockview)
}

// 标记视图容器内第一个可见的 .dv-view，供 CSS 去掉隐藏占位列留下的前导分隔线
// （不能用相邻兄弟近似：[可见][隐藏][可见] 里后一个的线是两侧面板之间的真实分隔线）。
// 只扫直接子节点：querySelector('.visible') 会被隐藏视图内嵌套 DockView 的同名视图抢先命中。
export const markFirstVisibleElement = group => {
    if (!group) return
    const viewContainerEle = group.element.parentElement?.parentElement;
    // 边条组不在 splitview 里，parentElement.parentElement 会落到更外层。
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

export { cerateDockview };
