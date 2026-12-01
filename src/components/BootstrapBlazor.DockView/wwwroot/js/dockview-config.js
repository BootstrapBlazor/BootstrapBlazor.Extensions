import { getPanelsFromOptions, movePanelContentToTemplate } from "./dockview-panel.js"
import { EDGE_POSITIONS, getConfigFromContent, mergeLayoutWithOptions, normalizeMaximizeState, pruneOrphanViews } from "./dockview-layout.js"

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

const initDockviewFromConfig = (dockview, options) => {
    const { layoutConfig, enableLocalStorage } = options;
    let config = null;
    if (layoutConfig) {
        try {
            config = JSON.parse(layoutConfig);
        }
        catch (error) {
            console.error('Invalid layoutConfig JSON string:', error);
        }
    }
    else if (enableLocalStorage) {
        try {
            let key = `${options.localStorageKey}-layout`;
            const layoutJson = localStorage.getItem(key);
            if (layoutJson) {
                config = JSON.parse(layoutJson);
            }
            else {
                key = `${options.localStorageKey}`;
                const layout = JSON.parse(localStorage.getItem(key));
                if (layout) {
                    localStorage.removeItem(key);
                    key = `${options.localStorageKey}-panels`;
                    const invisiblePanels = JSON.parse(localStorage.getItem(key));
                    if (invisiblePanels) {
                        localStorage.removeItem(key);
                    }
                    config = {
                        layout,
                        invisiblePanels: invisiblePanels || []
                    }
                }
            }
        }
        catch (error) {
            console.error('Invalid localStorage JSON string:', error);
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
            dockview.params.floatingGroups = layout.floatingGroups || []
            reconcileComponentLock(dockview, options, config.lockState)
        }
        catch (error) {
            console.error('Invalid localStorage JSON string:', error);
            loadLayout(dockview, getConfigFromContent(options));

            dockview.params.invisiblePanels = [];
            dockview.params.floatingGroups = [];
        }
    }
    else {
        loadLayout(dockview, getConfigFromContent(options));
        dockview.params.invisiblePanels = [];
        dockview.params.floatingGroups = [];
    }

    syncLayoutToContainer(dockview);
}

const syncLayoutToContainer = dockview => {
    const el = dockview.gridview?.element?.parentElement ?? dockview.element;
    if (!el) return;
    const width = el.clientWidth;
    const height = el.clientHeight;
    if (!width || !height) return;
    if (width === dockview.width && height === dockview.height) return;
    dockview.layout(width, height, true);
}


const saveConfig = dockview => {
    if (dockview.params.inited !== true || dockview.params.maximizing) {
        return;
    }

    if (!dockview.width || !dockview.height) {
        return;
    }

    dockview.panels.forEach(panel => {
        panel.params.isActive = panel.api.isActive || panel.group.activePanel === panel
    })

    let gridJson;
    dockview.params.maximizing = true;
    try {
        gridJson = dockview.toJSON();
    }
    finally {
        dockview.params.maximizing = false;
    }
    // Maximize is transient; don't persist it.
    normalizeMaximizeState(gridJson.grid);

    if (gridJson.edgeGroups) {
        Object.keys(gridJson.edgeGroups).forEach(position => {
            if (!gridJson.edgeGroups[position]?.group?.views?.length) {
                delete gridJson.edgeGroups[position];
            }
        });
        if (Object.keys(gridJson.edgeGroups).length === 0) {
            delete gridJson.edgeGroups;
        }
    }
    if (dockview.floatingGroups && dockview.floatingGroups.length > 0) {
        gridJson.floatingGroups.forEach((fg, index) => {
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
    const json = JSON.stringify({
        layout: gridJson,
        invisiblePanels: dockview.params.invisiblePanels,

        lockState: dockview.params.options.lock
    });

    if (dockview.params.options.enableLocalStorage) {
        const key = `${dockview.params.options.localStorageKey}-layout`;
        localStorage.setItem(key, json);
    }
    else {
        dockview._saveConfig?.fire(json);
    }
}

export const getInvisiblePanels = localStorageKey => {
    const storedStr = localStorage.getItem(localStorageKey);
    return storedStr ? JSON.parse(storedStr)?.invisiblePanels ?? [] : [];
}

const reconcileComponentLock = (dockview, options, savedLockState) => {
    if (typeof options.lock !== 'boolean'
        || typeof savedLockState !== 'boolean'
        || savedLockState === options.lock) return;
    const explicitKeys = new Set(getPanelsFromOptions(options)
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

export { initDockviewFromConfig, saveConfig };
export { syncLayoutWithOptions } from "./dockview-layout.js";