// Layout load/save (localStorage or C# callback) and lock reconciliation.
import { getOptionPanels, movePanelContentToTemplate } from "./dockview-panel.js"
import { EDGE_POSITIONS, buildLayoutFromContent, mergeLayoutWithOptions, normalizeMaximizeState, pruneOrphanViews, removeEmptyEdgeGroups } from "./dockview-layout.js"

const removeEdgeGroups = dockview => {
    EDGE_POSITIONS.forEach(position => {
        const group = dockview.getEdgeGroupPanel?.(position)
        if (!group) return
        const panels = [...group.panels]
        dockview.removeEdgeGroup(position)
        panels.forEach(panel => movePanelContentToTemplate(panel, true))
    })
}
const loadLayout = (dockview, layout) => {
    removeEdgeGroups(dockview)
    dockview.fromJSON(layout)
}

// Normalize external configs (native dockview layout or legacy
// { layout, invisiblePanels, lockState } envelope) to the internal shape.
const toLayoutConfig = config => {
    if (!config || typeof config !== 'object' || Array.isArray(config)) return null;
    if (config.layout && typeof config.layout === 'object') return config;
    if (config.grid && typeof config.grid === 'object') return { layout: config, invisiblePanels: [] };
    return null;
}

const initDockviewFromConfig = (dockview, options) => {
    const { layoutConfig, enableLocalStorage } = options;
    let config = null;
    let legacyKeys = [];
    if (layoutConfig) {
        try {
            config = toLayoutConfig(JSON.parse(layoutConfig));
            if (!config) {
                console.error('Unsupported DockView layout config format:', layoutConfig);
            }
        }
        catch (error) {
            console.error('Invalid layoutConfig JSON string:', error);
        }
    }
    else if (enableLocalStorage) {
        try {
            const key = `${options.localStorageKey}-layout`;
            const layoutJson = localStorage.getItem(key);
            if (layoutJson) {
                config = toLayoutConfig(JSON.parse(layoutJson));
            }
            else {
                const legacyKey = options.localStorageKey;
                const layout = JSON.parse(localStorage.getItem(legacyKey));
                if (layout) {
                    const panelsKey = `${legacyKey}-panels`;
                    const panelsJson = localStorage.getItem(panelsKey);
                    let invisiblePanels = [];
                    if (panelsJson) {
                        try {
                            const parsed = JSON.parse(panelsJson);
                            if (Array.isArray(parsed)) {
                                invisiblePanels = parsed;
                            }
                            else {
                                console.warn('Invalid legacy DockView invisible panels JSON: expected an array');
                            }
                        }
                        catch (error) {
                            console.warn('Invalid legacy DockView invisible panels JSON:', error);
                        }
                    }
                    legacyKeys = [panelsKey, legacyKey];
                    config = { layout, invisiblePanels };
                }
            }
        }
        catch (error) {
            console.error('Failed to load DockView layout from localStorage:', error);
        }
    }

    if (config) {
        try {
            mergeLayoutWithOptions(config, options);
            const { layout, invisiblePanels } = config;
            normalizeMaximizeState(layout?.grid);
            pruneOrphanViews(layout);
            loadLayout(dockview, layout);
            dockview.params.invisiblePanels = invisiblePanels || [];
            reconcileComponentLock(dockview, options, config.lockState)
            legacyKeys.forEach(key => localStorage.removeItem(key))
        }
        catch (error) {
            console.error('Failed to apply DockView layout config:', error);
            loadLayout(dockview, buildLayoutFromContent(options));

            dockview.params.invisiblePanels = [];
        }
    }
    else {
        loadLayout(dockview, buildLayoutFromContent(options));
        dockview.params.invisiblePanels = [];
    }

    resizeDockviewToContainer(dockview);
}

// Match the DockView layout to its mounted container's current size.
const resizeDockviewToContainer = dockview => {
    const el = dockview.gridview?.element?.parentElement ?? dockview.element;
    if (!el) return;
    const width = el.clientWidth;
    const height = el.clientHeight;
    if (!width || !height) return;
    if (width === dockview.width && height === dockview.height) return;
    dockview.layout(width, height, true);
}


// Normalized native layout (core toJSON shape); SaveLayout uses it directly, SaveConfig/localStorage embed it in an envelope.
const buildLayout = dockview => {
    let layout;
    const prevMaximizing = dockview.params.maximizing;
    dockview.params.maximizing = true;
    try {
        layout = dockview.toJSON();
    }
    finally {
        dockview.params.maximizing = prevMaximizing;
    }
    // Maximize is transient; don't persist it.
    normalizeMaximizeState(layout.grid);

    removeEmptyEdgeGroups(layout);

    if (dockview.floatingGroups && dockview.floatingGroups.length > 0) {
        layout.floatingGroups.forEach((fg, index) => {
            const group = dockview.floatingGroups[index].group
            if (fg.position.width > 0) {
                group.panels.forEach(panel => {
                    !panel.params.currentPosition && (panel.params.currentPosition = {})
                    panel.params.currentPosition.width = fg.position.width
                })
            }
            else {
                fg.position.width = group.getParams().currentPosition?.width || 500
            }
            if (fg.position.height > 0) {
                group.panels.forEach(panel => {
                    !panel.params.currentPosition && (panel.params.currentPosition = {})
                    panel.params.currentPosition.height = fg.position.height
                })
            }
            else {
                fg.position.height = group.getParams().currentPosition?.height || 350
            }
        })
    }
    return layout;
}

const saveConfig = dockview => {
    if (dockview._isDisposed) {
        return;
    }

    if (dockview.params.inited !== true || dockview.params.maximizing) {
        return;
    }

    if (!dockview.width || !dockview.height) {
        return;
    }

    const layout = buildLayout(dockview);
    const json = JSON.stringify({
        layout,
        invisiblePanels: dockview.params.invisiblePanels,
        lockState: dockview.params.options.lock
    });

    if (dockview.params.options.enableLocalStorage) {
        const key = `${dockview.params.options.localStorageKey}-layout`;
        try {
            localStorage.setItem(key, json);
        }
        catch (error) {
            console.error('Failed to save DockView layout to localStorage:', error);
        }
    }
    else {
        dockview._saveConfig?.fire(json);
    }
}

const reconcileComponentLock = (dockview, options, savedLockState) => {
    if (typeof options.lock !== 'boolean'
        || typeof savedLockState !== 'boolean'
        || savedLockState === options.lock) return;
    const explicitKeys = new Set(getOptionPanels(options)
        .filter(p => p.params.isLock != null)
        .map(p => p.params.key));
    const apply = panel => {
        if (!explicitKeys.has(panel.params.key)) panel.params.isLock = options.lock;
    };
    dockview.panels.forEach(apply);
    dockview.params.invisiblePanels?.forEach(apply);
    dockview.groups.forEach(group => {
        const explicitLocked = group.panels.some(p => p.params.isLock === true);
        group.locked = options.lock || explicitLocked ? 'no-drop-target' : false;
    });
};

export { initDockviewFromConfig, saveConfig, buildLayout };
