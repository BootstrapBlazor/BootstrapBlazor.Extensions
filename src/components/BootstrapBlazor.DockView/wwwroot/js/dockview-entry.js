// Wrapper module map (all modules are private to this component):
//   entry        entry/composition root: createDockview, lifecycle listeners, update/reset/switchLayout
//   config       layout load/save (localStorage or C# callback), native layout build, lock reconciliation
//   layout       pure layout-JSON build/merge/prune helpers
//   core-compat  one-time dockview-core prototype patches and per-instance guards
//   group        group initialization, action container wiring, panel add/remove orchestration
//   group-actions floating/edge/pin/packup/maximize operations and action button state
//   panel        panel content component, title/close helpers, option-panel parsing
//   panel-state  visibility marks/loadTabs publishes and closed-panel bookkeeping
//   autohide     edge peek module (AutoHideEdgeGroup)
//   icon         icon cache/clone
import { DockviewComponent } from "./dockview-core.esm.js"
import { DockviewPanelContent } from "./dockview-panel.js"
import { onAddGroup, addPanelFromOptions, refreshActionStates, createHeaderActionsRenderer } from "./dockview-group.js"
import { applyGroupLock, observeFloatingGroupLocationChange, observeOverlayChange, onMaximizedGroupChange } from "./dockview-group-actions.js"
import { getOptionPanels, findPanelByContent, updateCloseButton } from "./dockview-panel.js"
import { onAddPanel, onRemovePanel, syncLoadTabs, markFirstVisibleElement } from "./dockview-panel-state.js"
import { initDockviewFromConfig, saveConfig, buildLayout } from './dockview-config.js'
import { installCoreCompat, syncHiddenSash } from './dockview-core-compat.js'
import { registerEdgePeekModule } from './dockview-autohide.js'

// Per-instance guard: layout listeners are registered once per dockview.
const layoutEventsInited = new WeakSet()

const viewportSize = () => ({
    width: document.documentElement.clientWidth || window.innerWidth || 0,
    height: document.documentElement.clientHeight || window.innerHeight || 0
})
// Allow floating windows outside the local dockview, but keep them inside the browser viewport.
const keepFloatingInsideViewport = ({ group, proposed }) => {
    const shell = group.element?.closest('.dv-resize-container')
    const host = shell?.parentElement
    if (!host || !(proposed.width > 0) || !(proposed.height > 0)) return undefined
    const view = viewportSize()
    if (!(view.width > 0) || !(view.height > 0)) return undefined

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

// Floating windows stay single-group; reject drops that would create a second group.
const guardFloatingGroupDrop = event => {
    if (event.group?.api?.location?.type !== 'floating') return
    const data = event.getData()
    if (!data) return

    const isTabGroupDrag = data.panelId == null && data.tabGroupId != null
    const isGroupDrag = data.panelId == null && !isTabGroupDrag
    const isSelfGroupDrag = isGroupDrag && data.viewId === event.group.api.accessor?.id && data.groupId === event.group.id
    if (isSelfGroupDrag) return

    if ((isGroupDrag || isTabGroupDrag) && event.kind === 'tab') {
        event.preventDefault()
        return
    }
    if (isGroupDrag && !event.edge && !event.edgeGroup) {
        event.preventDefault()
        return
    }

    const wouldSplit = event.kind === 'content' && event.position !== 'center' && !event.edge && !event.edgeGroup
    if (wouldSplit) {
        event.preventDefault()
    }
}

const createDockview = (el, options) => {
    registerEdgePeekModule()
    const theme = options.theme || "dockview-theme-light";
    const template = el.querySelector('template');

    // C# omits the default renderer value; normalize it for the wrapper's exact checks.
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

        floatingGroupBounds: {
            minimumWidthWithinViewport: -10000,
            minimumHeightWithinViewport: -10000
        },

        transformFloatingGroupDrag: keepFloatingInsideViewport,

        floatingGroupDragHandle: 'tabbar',
        createComponent: option => new DockviewPanelContent(option),
        createRightHeaderActionComponent: group => createHeaderActionsRenderer(group)
    });
    installCoreCompat(dockview);
    initDockview(dockview, options, template);
    promoteNestedPopupRoot(el, dockview);
    return dockview;
}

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

    popup.addDisposables({ dispose: () => popup._element?.remove() })
}

const postLayoutInit = dockview => {
    if (dockview._isDisposed) {
        return
    }

    dockview.floatingGroups.forEach(fg => {
        observeOverlayChange(fg.overlay, fg.group)
        observeFloatingGroupLocationChange(fg.group)
    })

    dockview.groups.forEach(group => markFirstVisibleElement(group))

    syncHiddenSash(dockview)

    if (!layoutEventsInited.has(dockview)) {
        layoutEventsInited.add(dockview)
        dockview.onDidLayoutFromJSON(() => {
            dockview.groups.forEach(group => markFirstVisibleElement(group))
        })
        let pendingSashSync = false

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
    // Wrapper-private state on the component instance; core never touches `this.params`.
    // - data: options / template / invisiblePanels (options and invisiblePanels are persisted by saveConfig)
    // - transition gates: inited / resetting / maximizing / floatingTransition — suppress content moves and
    //   layout notifications while the layout is being built or is mid-transition.
    // Check that dockview-core still leaves `this.params` free before upgrading the bundle.
    dockview.params = { options, template };
    dockview.init = function (options) {
        initDockviewFromConfig(this, options);
        postLayoutInit(this);
    }

    dockview.switchTheme = theme => {
        if (!theme) return;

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
            applyGlobalGroupLock(dockview, options);
        }
        if (oldOptions.theme !== options.theme) {
            dockview.switchTheme(options.theme);
        }

        if (options.layoutConfig) {
            dockview.reset(dockview.params.options);
        }
        else {
            syncPanelsFromOptions(dockview, dockview.params.options);
        }
    }

    dockview.reset = options => {
        const previousOptions = dockview.params.options;
        dockview.params.options = { ...options, renderer: options.renderer || 'onlyWhenVisible' };

        if (previousOptions?.theme !== dockview.params.options.theme) {
            dockview.switchTheme(dockview.params.options.theme);
        }
        dockview.params.inited = false;
        dockview.params.resetting = true;
        try {
            dockview.init(dockview.params.options);
        }
        finally {
            dockview.params.resetting = false;
        }
    }

    dockview.switchLayout = options => {
        dockview.reset(options);
    }

    dockview.onDidRemovePanel(onRemovePanel);

    dockview.onDidAddPanel(onAddPanel);

    dockview.onDidAddGroup(onAddGroup);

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

    dockview.onWillShowOverlay(guardFloatingGroupDrop)

    dockview.gridview.onDidChange(() => {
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

    dockview._rootDropTargetService?.onDrop(() => {
        saveConfig(dockview)
    })

    dockview.init(options);
}

const stripNullish = (obj) => Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v != null)
);

const syncPanelsFromOptions = (dockview, options) => {
    const optionsPanels = getOptionPanels(options);
    const panels = optionsPanels.filter(p => p.params.visible);
    const localPanels = dockview.panels;
    panels.forEach(p => {
        const pan = findPanelByContent(localPanels, p);
        if (pan === void 0) {
            const existingPanel = findPanelByContent(dockview.params.invisiblePanels, p);
            const panel = existingPanel ?
                {
                    ...existingPanel,
                    ...stripNullish(p),
                    params: { ...existingPanel.params, ...stripNullish(p.params) }
                } : p;
            const groupPanels = panels.filter(p1 => p1.params.parentId == p.params.parentId);
            let indexOfOptions = groupPanels.findIndex(p => p.params.key == panel?.params.key);
            indexOfOptions = indexOfOptions == -1 ? 0 : indexOfOptions;
            addPanelFromOptions(dockview, panel, panels, indexOfOptions);
        }
        else {
            if (pan.title !== p.title) {
                pan.setTitle(p.title)
            }
            // Write the core field directly: DockviewPanel exposes no params setter, and
            // api.updateParameters does not update DockviewPanel._params, which toJSON() serializes.
            pan._params = {
                ...pan.params,
                ...p.params
            }
            updateCloseButton(pan)
        }
    })

    localPanels.forEach(item => {
        let pan = findPanelByContent(panels, item);
        if (pan === void 0) {
            const group = item.group;

            const moveToTemplate = optionsPanels.some(p => p.params.key == item.params.key);
            group.model.closePanel(item, false, moveToTemplate);

            if (group.panels.length === 0) {
                dockview.setVisible(group, false)
            }
        }
    })

    refreshActionStates(dockview)
}

const applyGlobalGroupLock = (dockview, options) => {
    dockview.groups.forEach(group => {
        applyGroupLock(group, group.header.rightActionsContainer, options.lock)
    })

    refreshActionStates(dockview)
}

export { createDockview, buildLayout };
