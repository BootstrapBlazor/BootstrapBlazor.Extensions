// Auto-hide edge groups: a collapsed strip tab opens a peek overlay.
// Always-rendered content is anchored to the clip rect through host.repositionPanelOverlay.
import {
    defineModule, registerModules, DockviewCompositeDisposable,
    createDismissableLayer, prefersReducedMotion
} from './dockview-core.esm.js'
import { getIcon } from './dockview-icon.js'
import { unpinFromEdge, isLocked } from './dockview-group-actions.js'
import { saveConfig } from './dockview-config.js'

const PEEK_MS = 150
const STRIP_FALLBACK = 35

const PEEK_MIN_SIZE = 180
const EDGE_POSITIONS = ['left', 'right', 'top', 'bottom']

const AXIS = {
    left: { inline: true, sign: -1 },
    right: { inline: true, sign: 1 },
    top: { inline: false, sign: -1 },
    bottom: { inline: false, sign: 1 }
}

const TITLEBAR_FALLBACK = 30

const setRect = (el, r) => {
    el.style.left = `${r.left}px`
    el.style.top = `${r.top}px`
    el.style.width = `${r.width}px`
    el.style.height = `${r.height}px`
}

class BBAutoHideService {
    constructor(host) {
        this._host = host
        this._session = null
        this._listeners = new Map()
        this._disposables = new DockviewCompositeDisposable()
    }

    init() {
        const host = this._host

        const doc = host.overlayRoot?.ownerDocument ?? window.document
        const onClick = event => this._onStripClick(event)
        const onKeyDown = event => {
            if (event.key === 'Enter' || event.key === ' ') this._onStripClick(event)
        }
        doc.addEventListener('click', onClick, true)
        doc.addEventListener('keydown', onKeyDown)

        this._disposables.addDisposables(
            {
                dispose: () => {
                    doc.removeEventListener('click', onClick, true)
                    doc.removeEventListener('keydown', onKeyDown)
                }
            },
            host.onDidAddGroup(group => {
                this._track(group)

                queueMicrotask(() => this._track(group))
            }),
            host.onDidRemoveGroup(group => {
                this._untrack(group)
                if (this._session?.group === group) this._teardown()
            }),

            host.onDidEdgeGroupAutoHideChange(group => {
                if (this._session?.group === group && !host.isEdgeGroupAutoHide(group)) this._teardown()
            })
        )
        host.groups.forEach(g => this._track(g))
    }

    dispose() {
        this._teardown()
        this._listeners.forEach(d => d.dispose())
        this._listeners.clear()
        this._disposables.dispose()
    }

    peek(position, peek) {
        if (peek) this._open(position)
        else if (this._session?.position === position) this._teardown()
    }

    pin(position) {
        const group = this._host.getEdgeGroupPanel(position)
        if (this._session?.group === group) this._teardown()
        if (group) this._host.setEdgeGroupCollapsed(group, false)
    }

    autoHide(position) {
        const group = this._host.getEdgeGroupPanel(position)
        if (this._session?.group === group) this._teardown()
        if (group) this._host.setEdgeGroupCollapsed(group, true)
    }

    _track(group) {
        if (group.api?.location?.type !== 'edge') return
        if (this._listeners.has(group)) return

        const collapsedDisposable = group.api.onDidCollapsedChange(event => {
            const position = this._positionOf(group)
            if (!position) return
            group.api.setHeaderPosition(event.isCollapsed ? position : 'top')
        })
        this._listeners.set(group, { dispose: () => collapsedDisposable.dispose() })
    }

    _untrack(group) {
        this._listeners.get(group)?.dispose()
        this._listeners.delete(group)
    }

    _groupFrom(target) {
        if (!target?.closest) return undefined
        for (const group of this._listeners.keys()) {
            if (group.element.contains(target)) return group
        }
        return undefined
    }

    _onStripClick(event) {
        const group = this._groupFrom(event.target)
        if (!group) return
        if (event.defaultPrevented) return
        const host = this._host
        if (!host.isEdgeGroupAutoHide(group)) return
        const tabEl = event.target.closest('.dv-tab')
        if (!tabEl) return

        if (event.target.closest('.bb-dockview-item-title-icon')) {
            event.preventDefault()
            return
        }

        if (event.target.closest('.dv-default-tab-action')) return
        if (!group.api.isCollapsed()) return
        event.preventDefault()

        const panel = group.panels.find(p => p.view?.tab?.element && tabEl.contains(p.view.tab.element))
            || group.panels.find(p => (p.title || p.id) === tabEl.getAttribute('aria-label'))
        if (this._session?.group === group) {
            if (this._session.panel === panel) this._teardown()
            else this._switch(panel)
            return
        }
        this._open(this._positionOf(group), panel || group.activePanel)
    }

    _positionOf(group) {
        const host = this._host
        for (const position of EDGE_POSITIONS) {
            if (host.getEdgeGroupPanel(position) === group) return position
        }
        return undefined
    }

    _open(position, panel) {
        const host = this._host
        const group = host.getEdgeGroupPanel(position)
        if (!group || group.api.location.type !== 'edge') return
        if (!host.isEdgeGroupAutoHide(group) || !group.api.isCollapsed()) return
        if (this._session) this._teardown()

        const doc = group.element.ownerDocument

        const clip = doc.createElement('div')
        clip.className = `bb-edge-peek-clip bb-edge-peek-clip-${position}`

        const overlay = doc.createElement('div')
        overlay.className = 'bb-edge-peek'
        overlay.setAttribute('role', 'dialog')

        const bar = doc.createElement('div')
        bar.className = 'bb-edge-peek-titlebar'
        const title = doc.createElement('div')
        title.className = 'bb-edge-peek-title'
        const actions = doc.createElement('div')
        actions.className = 'bb-edge-peek-actions'

        const cloneIcon = (selector, name) => {
            const source = group.element.querySelector(`.dv-right-actions-container ${selector}`)
            const icon = source ? source.cloneNode(true) : getIcon(name)
            icon.classList.remove('bb-show', 'bb-pin')
            return icon
        }
        const unpin = cloneIcon('.bb-dockview-control-icon-pushpin', 'pushpin')
        unpin.classList.add('bb-edge-peek-pin')
        const close = cloneIcon('.bb-dockview-control-icon-close', 'close')
        close.classList.add('bb-edge-peek-close')

        const peekLocked = !!isLocked(group)
        unpin.classList.toggle('bb-disabled', peekLocked)
        close.classList.toggle('bb-disabled', peekLocked)
        actions.append(unpin, close)
        bar.append(title, actions)

        const frame = doc.createElement('div')
        frame.className = `bb-edge-peek-frame bb-edge-peek-frame-${position}`

        const handle = doc.createElement('div')
        handle.className = `bb-edge-peek-handle bb-edge-peek-handle-${position}`
        frame.appendChild(handle)

        const container = group.model.contentContainer.element
        const restore = container.parentElement
        container.style.width = '100%'
        container.style.height = '100%'
        overlay.appendChild(container)
        clip.append(overlay)
        host.overlayRoot.append(clip, bar, frame)
        host.setEdgeGroupPeeking(group, true)

        const session = this._session = {
            group, position, panel: null, clip, overlay, header: bar, frame, title,
            closeBtn: close,

            showCloseOf: p => (p?.params?.showClose ?? this._host.options?.showClose ?? true) !== false,
            container, restore, size: 0, renderLayer: null, disposables: new DockviewCompositeDisposable()
        }

        group.element.classList.add('bb-edge-peeking')

        this._layoutPeek(session)
        this._switch(panel || group.activePanel)

        this._bindResize(session, handle)

        unpin.addEventListener('click', () => {
            const target = session.group

            if (isLocked(target)) return

            const originId = session.panel?.params?.edgeOrigin ?? ''
            this._teardown()
            unpinFromEdge(target, originId)
        })
        close.addEventListener('click', () => {
            if (isLocked(session.group)) return
            (session.panel || group.activePanel)?.api.close()
        })

        session.disposables.addDisposables(

            group.api.onDidActivePanelChange(e => {
                if (this._session === session) this._switch(e.panel)
            }),

            group.api.onDidCollapsedChange(e => {
                if (!e.isCollapsed && this._session === session) this._teardown()
            }),

            group.model.onDidRemovePanel(() => {
                if (group.model.isEmpty && this._session === session) this._teardown()
            }),

            createDismissableLayer({
                window: host.overlayRoot.ownerDocument?.defaultView ?? window,
                elements: () => [clip, bar, frame, group.element],
                isInside: e => this._pointInside(session, e.clientX, e.clientY),
                resize: true,
                onDismiss: () => { if (this._session === session) this._teardown() }
            })
        )

        const lockHost = group.api.accessor.element
        const onActionsRefreshed = () => {
            if (this._session !== session) return
            const locked = !!isLocked(group)
            unpin.classList.toggle('bb-disabled', locked)
            close.classList.toggle('bb-disabled', locked)
        }
        lockHost?.addEventListener('bb-dockview-actions-refreshed', onActionsRefreshed)
        session.disposables.addDisposables({ dispose: () => lockHost?.removeEventListener('bb-dockview-actions-refreshed', onActionsRefreshed) })

        this._slideIn(session)

        host.announce?.(`面板「${session.panel?.title || session.panel?.id || ''}」滑出预览`)
    }

    _layoutPeek(session) {
        const rootRect = this._host.overlayRoot.getBoundingClientRect()
        const stripRect = session.group.element.getBoundingClientRect()

        const size = Math.max(session.size || this._host.getEdgeGroupExpandedSize(session.position) || 300, STRIP_FALLBACK)
        const left = stripRect.left - rootRect.left
        const top = stripRect.top - rootRect.top

        let box
        switch (session.position) {
            case 'left':
                box = { left: left + stripRect.width, top, width: size, height: stripRect.height }
                break
            case 'right':
                box = { left: left - size, top, width: size, height: stripRect.height }
                break
            case 'top':
                box = { left, top: top + stripRect.height, width: stripRect.width, height: size }
                break
            default:
                box = { left, top: top - size, width: stripRect.width, height: size }
                break
        }

        const bar = Math.min(session.header.offsetHeight || TITLEBAR_FALLBACK, box.height)
        setRect(session.header, { ...box, height: bar })
        setRect(session.frame, box)
        setRect(session.clip, { left: box.left, top: box.top + bar, width: box.width, height: Math.max(0, box.height - bar) })
    }

    _pointInside(session, x, y) {
        const hit = el => {
            const r = el.getBoundingClientRect()
            return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
        }
        return hit(session.group.element) || hit(session.clip) || hit(session.header)
    }

    _slideIn(session) {
        const overlay = session.overlay
        const axis = AXIS[session.position]
        const css = `translate${axis.inline ? 'X' : 'Y'}`

        overlay.style.transform = `${css}(${100 * axis.sign}%)`

        const doc = overlay.ownerDocument
        const win = doc.defaultView
        const start = win?.performance?.now?.()

        if (prefersReducedMotion(doc) || typeof win?.requestAnimationFrame !== 'function' || start === undefined) {
            overlay.style.transform = ''
            this._anchorRenderLayer(session)
            return
        }
        const step = now => {
            if (this._session !== session) return
            const t = Math.min(1, (now - start) / PEEK_MS)
            const eased = 1 - Math.pow(1 - t, 3)
            overlay.style.transform = t >= 1 ? '' : `${css}(${(1 - eased) * 100 * axis.sign}%)`
            this._anchorRenderLayer(session)
            if (t < 1) win.requestAnimationFrame(step)
        }
        win.requestAnimationFrame(step)
    }

    _anchorRenderLayer(session) {
        const panel = session.panel
        if (!panel || panel.api.renderer !== 'always') return
        const rect = session.clip.getBoundingClientRect()

        const clip = rect.width > 0 && rect.height > 0 ? rect : undefined
        this._host.repositionPanelOverlay(panel, true, clip)

        session.renderLayer = panel.view?.content?.element?.parentElement

        this._showLayer(session.renderLayer)
    }

    _switch(panel) {
        const s = this._session
        if (!s || !panel || s.group.panels.indexOf(panel) === -1) return

        if (s.panel && s.panel !== panel) {
            this._hideRenderLayers(s.group, panel, s.renderLayer)
            s.renderLayer = null
            this._host.repositionPanelOverlay(s.panel, false)
        }
        s.panel = panel
        if (s.group.activePanel !== panel) s.group.model.openPanel(panel)
        s.title.textContent = panel.title || panel.id

        s.closeBtn.style.display = s.showCloseOf(panel) ? '' : 'none'
        this._anchorRenderLayer(s)
    }

    _bindResize(session, handle) {
        const doc = handle.ownerDocument
        const position = session.position
        const axis = AXIS[position]

        const dir = position === 'left' || position === 'top' ? 1 : -1
        const onDown = event => {
            if (event.button) return
            event.preventDefault()
            event.stopPropagation()
            const rect = session.clip.getBoundingClientRect()

            const bar = session.header.offsetHeight || TITLEBAR_FALLBACK
            const startSize = (axis.inline ? rect.width : rect.height + bar) || session.size || 0
            const start = axis.inline ? event.clientX : event.clientY
            const stripEl = session.group.element.getBoundingClientRect()
            const stripSize = (axis.inline ? stripEl.width : stripEl.height) || STRIP_FALLBACK
            const hostSize = axis.inline ? this._host.width : this._host.height
            const rootRect = this._host.overlayRoot.getBoundingClientRect()
            const boxSize = Math.max(hostSize || 0, (axis.inline ? rootRect.width : rootRect.height) || 0)

            const max = boxSize > PEEK_MIN_SIZE + stripSize ? boxSize - stripSize - 40 : Number.POSITIVE_INFINITY
            const body = doc.body
            const prevCursor = body.style.cursor
            const prevSelect = body.style.userSelect
            body.style.cursor = axis.inline ? 'ew-resize' : 'ns-resize'
            body.style.userSelect = 'none'
            const move = moveEvent => {
                if (this._session !== session) return cleanup()
                if (moveEvent.buttons === 0) return up()
                const delta = (axis.inline ? moveEvent.clientX : moveEvent.clientY) - start
                session.size = Math.max(PEEK_MIN_SIZE, Math.min(max, startSize + delta * dir))

                this._layoutPeek(session)
                this._anchorRenderLayer(session)
            }
            const up = () => {
                const active = this._session === session
                cleanup()

                if (!active || !session.size) return

                const group = session.group
                if (group && group.model.location.type === 'edge') {
                    group.api.setSize(axis.inline ? { width: session.size } : { height: session.size })
                    saveConfig(group.api.accessor)
                }
            }

            const cleanup = () => {
                doc.removeEventListener('pointermove', move)
                doc.removeEventListener('pointerup', up)
                doc.removeEventListener('pointercancel', up)
                body.style.cursor = prevCursor
                body.style.userSelect = prevSelect
                if (session.dragCleanup === cleanup) session.dragCleanup = null
            }
            session.dragCleanup = cleanup
            doc.addEventListener('pointermove', move)
            doc.addEventListener('pointerup', up)
            doc.addEventListener('pointercancel', up)
        }
        handle.addEventListener('pointerdown', onDown)
        session.disposables.addDisposables({ dispose: () => handle.removeEventListener('pointerdown', onDown) })
    }

    _hideLayer(el) {
        if (!el || !el.classList.contains('dv-render-overlay')) return
        el.style.visibility = 'hidden'
        el.style.pointerEvents = 'none'
        el.style.clipPath = ''
        el.style.zIndex = ''
    }

    _showLayer(el) {
        if (!el || !el.classList.contains('dv-render-overlay')) return
        el.style.visibility = ''
    }

    _hideRenderLayers(group, keep, extra) {
        this._hideLayer(extra)
        if (!group) return
        for (const panel of group.panels) {
            if (panel === keep) continue
            this._hideLayer(panel.view?.content?.element?.parentElement)
        }
    }

    _teardown() {
        const s = this._session
        if (!s) return
        this._session = null

        s.dragCleanup?.()
        s.group.element.classList.remove('bb-edge-peeking')

        this._hideRenderLayers(s.group, null, s.renderLayer)
        this._host.setEdgeGroupPeeking(s.group, false)

        if (s.panel) this._host.repositionPanelOverlay(s.panel, false)
        this._host.announce?.('预览已收回')
        s.disposables.dispose()

        s.container.style.width = ''
        s.container.style.height = ''
        if (s.container.parentElement === s.overlay) s.restore.appendChild(s.container)
        s.clip.remove()
        s.header.remove()
        s.frame.remove()
    }
}

const BBAutoHideModule = defineModule({
    name: 'AutoHideEdgeGroup',
    serviceKey: 'autoHideEdgeGroupService',
    create: host => new BBAutoHideService(host),
    init: (_, service) => {
        service.init()
        return service
    }
})

export const registerEdgePeekModule = () => {
    registerModules([BBAutoHideModule])
}
