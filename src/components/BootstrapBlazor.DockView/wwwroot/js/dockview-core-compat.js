// Installs the wrapper's dockview-core patches: prototype overrides plus per-instance guards.
// Core internals used directly (re-check on dockview-core upgrade):
//   DockviewComponent._isDisposed (Disposable), ._rootDropTargetService
//   DockviewPanel._params, DefaultTab._content, DockviewGroupPanelApiImpl._pendingSize
//   PopupService._element, Gridview._maximizedNode, Splitview._proportions
// Semi-public: group.model.location, group.header.rightActionsContainer, floatingGroups[].overlay, panel.view.tab/content.
// Emitters created by `dockview.on(...)` (e.g. _loadTabs/_saveConfig) are wrapper-owned, not core internals.
import { DockviewComponent, DockviewGroupPanel, DockviewGroupPanelModel, DockviewEmitter } from "./dockview-core.esm.js"
import { movePanelContentToTemplate } from "./dockview-panel.js"
import { disposeGroup, closeEdgeGroup, markFirstVisibleElement } from "./dockview-group.js"

let prototypesInstalled = false

const installPrototypeCompat = () => {
    if (prototypesInstalled) return
    prototypesInstalled = true

    DockviewComponent.prototype.on = function (eventType, callback) {
        this['_' + eventType] = new DockviewEmitter();
        this['_' + eventType].event(callback)
    }

    const groupDispose = DockviewGroupPanel.prototype.dispose
    DockviewGroupPanel.prototype.dispose = function () {
        disposeGroup(this)
        groupDispose.call(this)
    }
    DockviewGroupPanel.prototype.getParams = function () {
        return this.activePanel?.params || {}
    }

    DockviewGroupPanel.prototype.setParams = function (data) {
        Object.keys(data).forEach(key => {
            this.panels.forEach(panel => panel.params[key] = data[key])
        })
    }

    // core removeGroup has no edge or floating branch; close their panels so visibility events fire.
    const removeGroup = DockviewComponent.prototype.removeGroup
    DockviewComponent.prototype.removeGroup = function (...args) {
        const group = args[0]
        // While the layout is resetting (or reclaiming a float origin), removal only returns panel
        // content to the template instead of closing panels.
        if (this.params.resetting) {
            const panels = [...group.panels];
            removeGroup.apply(this, args)
            panels.forEach(panel => {
                movePanelContentToTemplate(panel, true);
            })
            return
        }

        const type = group.api.location.type;
        if (type == 'grid') {
            [...group.panels].forEach(panel => {
                panel.api.close()
            })
            this.setVisible(group, false)
        }
        else if (type == 'edge') {
            closeEdgeGroup(this, group)
            return
        }
        else if (type == 'floating') {
            // Close panels (like the grid path) so each fires _panelVisibleChanged; the last close re-enters empty and removes the group.
            const panels = [...group.panels]
            if (panels.length === 0) {
                return removeGroup.apply(this, args)
            }
            panels.forEach(panel => panel.api.close())
        }
    }

    const closePanel = DockviewGroupPanelModel.prototype.closePanel;

    // Locks guard user entry points only; programmatic closes must still proceed.
    DockviewGroupPanelModel.prototype.closePanel = function (panel, triggerVisibleChangedCallback = true, moveToTemplate = true) {
        closePanel.call(this, panel);
        if (triggerVisibleChangedCallback) {
            this.accessor._panelVisibleChanged?.fire({ key: panel.params.key, status: false });
        }
        if (moveToTemplate) {
            movePanelContentToTemplate(panel, true);
        }
    }

    const setVisible = DockviewComponent.prototype.setVisible
    DockviewComponent.prototype.setVisible = function (...args) {
        setVisible.apply(this, args);
        markFirstVisibleElement(args[0])
    }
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

export const installCoreCompat = dockview => {
    installPrototypeCompat()
    guardCollapsedSaveProportions(dockview)
    guardMaximizeExit(dockview)
}

// Lock sashes that no longer separate two visible views.
const syncHiddenSash = dockview => {
    const splitviews = []
    const seen = new Set()
    dockview.groups.forEach(group => {
        const branch = getBranchByGroup(group)
        const sv = branch?.splitview
        if (!sv || seen.has(sv)) return
        seen.add(sv)
        splitviews.push({
            sv,
            horizontal: branch.orientation === 'HORIZONTAL',
            fallbackViewContainer: group.element.parentElement?.parentElement
        })
    })

    splitviews.forEach(({ sv, horizontal, fallbackViewContainer }) => {
        const splitviewRoot = sv.sashes?.[0]?.container?.parentElement?.parentElement

        const viewContainer = splitviewRoot?.querySelector(':scope > .dv-view-container')
            ?? fallbackViewContainer
        if (!viewContainer) return
        const views = [...viewContainer.children].filter(el => el.classList.contains('dv-view'))

        const hasHidden = views.some(el => !el.classList.contains('visible'))

        const coord = el => parseFloat(horizontal ? el.style.left : el.style.top)
        const size = el => parseFloat(horizontal ? el.style.width : el.style.height)
        const visibles = views
            .filter(el => el.classList.contains('visible'))
            .map(el => ({ left: coord(el), size: size(el) }))
            .filter(v => Number.isFinite(v.left) && Number.isFinite(v.size))

        sv.sashes?.forEach(sash => {
            const el = sash.container
            if (!hasHidden) {
                el.classList.remove('bb-sash-locked')
                return
            }
            const raw = parseFloat(horizontal ? el.style.left : el.style.top)

            if (!Number.isFinite(raw)) return
            const boundary = raw + 2
            const leftOk = visibles.some(v => Math.abs(v.left + v.size - boundary) <= 3)
            const rightOk = visibles.some(v => Math.abs(v.left - boundary) <= 3)

            el.classList.toggle('bb-sash-locked', !(leftOk && rightOk))
        })
    })
}

function getBranchByGroup(group) {
    const groupEle = group.element
    const root = group.api.accessor.gridview.root
    return getBranch(root, groupEle)
}
function getBranch(branchNode, groupEle) {
    let sashes
    if (branchNode.children?.find(bn => bn.element === groupEle)) {
        return branchNode
    }
    else {
        for (let bn of branchNode.children.filter(child => child.children)) {
            sashes = getBranch(bn, groupEle)
            if (sashes) return sashes
        }
    }
}

export { syncHiddenSash };