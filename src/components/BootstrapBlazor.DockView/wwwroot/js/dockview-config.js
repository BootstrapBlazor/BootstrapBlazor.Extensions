import { getPanelsFromOptions, getRootContent, movePanelContentToTemplate, normalizeRenderer } from "./dockview-panel.js"

// core 的 fromJSON 只清 edge 组的面板、不摘组（deserialize 也只加不删），旧边条会以空条残留并被
// toJSON 写回存档。每次 fromJSON 前先摘掉已有 edge 组（目标布局里的按存档重建）；removeEdgeGroup
// 内部走 removePanel，不经 closePanel，所以移除后显式把内容元素放回 <template>。
const EDGE_POSITIONS = ['left', 'right', 'top', 'bottom']
const removeEdgeGroups = dockview => {
    EDGE_POSITIONS.forEach(position => {
        // getEdgeGroup() 返回 api，取面板要用 getEdgeGroupPanel()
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
            // 回退到完整默认布局：清掉失败布局留下的不可见记录，避免 toggleComponent 跳过补加。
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


const getConfigFromContent = options => {
    const { width, height } = { width: 800, height: 600 };
    const groups = [];
    const getGroupId = getGroupIdFunc(groups);
    options = filterEmptyContent(options)
    const rootContent = getRootContent(options)
    if (!rootContent) {
        return {
            activeGroup: '',
            grid: { width, height, orientation: 'HORIZONTAL', root: { type: 'branch', size: 0, data: [] } },
            panels: {}
        }
    }
    const rootParent = { content: [rootContent] }
    const panels = {}, rootType = rootContent.type
    const orientation = rootType === 'column' ? 'VERTICAL' : 'HORIZONTAL';
    const root = getTree(rootContent, { width, height, orientation }, rootParent, panels, getGroupId, options)
    // core 要求 grid.root 为 branch；根是 Group/Component 时包一层
    const gridRoot = root.type === 'branch' ? root : { type: 'branch', size: root.size, data: [root] }
    return {
        activeGroup: pickActiveGroup(groups),
        grid: { width, height, orientation, root: gridRoot },
        panels
    }
}

// 历史默认激活第二个组；不存在或不可见时回退第一个可见组，避免指向被关闭的隐藏空组
const pickActiveGroup = groups => {
    const second = groups[1];
    if (second?.visible) return second.id;
    return groups.find(g => g.visible)?.id ?? '';
}

const mergeLayoutWithOptions = (config, options) => {
    const { layout, invisiblePanels } = config;
    // Clean invisiblePanels before merging, so sync's panelsToAdd can re-add the cleaned channels
    const optionKeys = new Set(getPanelsFromOptions(options).map(p => p.params?.key).filter(Boolean));
    const cleaned = (invisiblePanels || []).filter(p => {
        if (p.params?.showClose === false) return false;   // data-driven channel wrongly registered -> drop
        const key = p.params?.key;
        if (key && !optionKeys.has(key)) return false;     // key no longer in options (stale after dataset switch)
        return true;
    });
    // Sentinel: warn when a data-driven channel was wrongly in invisiblePanels (silent otherwise)
    const wronglyRegistered = (invisiblePanels || []).filter(p => p.params?.showClose === false);
    if (wronglyRegistered.length > 0) {
        console.warn('[dockview] data-driven channel wrongly in invisiblePanels (auto-cleared):',
            wronglyRegistered.map(p => p.params?.key), '| storage:', options.localStorageKey);
    }
    config.invisiblePanels = cleaned;
    config.layout = syncLayoutWithOptions(layout, options, cleaned);
}

const getGroupIdFunc = groups => {
    let currentId = 0;
    return visible => {
        const id = `${currentId++}`;
        groups.push({ id, visible });
        return id;
    };
};

const filterEmptyContent = function (data) {
    if (!data || typeof data !== 'object') return data;

    if (Array.isArray(data.content)) {
        data.content = data.content
            .map(item => filterEmptyContent(item))
            .filter(item => !(Array.isArray(item.content) && item.content.length === 0));
    }

    return data;
}

const getTree = (contentItem, { width, height, orientation }, parent, panels, getGroupId, options) => {
    const length = parent.content.length;
    const boxSize = orientation === 'HORIZONTAL' ? width : height;
    let size;
    const hasSizeList = parent.content.filter(item => item.width || item.height)
    const hasSizeLen = hasSizeList.length
    if (hasSizeLen === 0) {
        size = (1 / length * boxSize).toFixed(2) * 1
    }
    else {
        size = hasSizeList.reduce((pre, cur) => pre + getSize(boxSize, cur.width || cur.height), 0)
        size = ((boxSize - size) / (length - hasSizeLen)).toFixed(2) * 1
    }
    orientation === 'HORIZONTAL' ? width = size : height = size
    orientation = orientation === 'HORIZONTAL' ? 'VERTICAL' : 'HORIZONTAL'

    let obj = {}
    if (contentItem.type === 'row' || contentItem.type === 'column') {
        obj.type = 'branch';
        obj.size = getSize(boxSize, contentItem.width || contentItem.height) || size
        obj.data = contentItem.content.map(item => getTree(item, { width, height, orientation }, contentItem, panels, getGroupId, options))
    }
    else if (contentItem.type === 'group') {
        obj = getGroupNode(contentItem, size, boxSize, parent, panels, getGroupId, options);
    }
    else if (contentItem.type === 'component') {
        obj = getLeafNode(contentItem, size, boxSize, parent, panels, getGroupId, options);
    }
    return obj
}

const getSize = (size, rate) => {
    return rate ? size * (rate / 100) : false
}

const getGroupNode = (contentItem, size, boxSize, parent, panels, getGroupId, options) => {
    const visible = contentItem.content.some(item => item.visible !== false);
    const views = contentItem.content.map(item => {
        panels[item.id] = {
            id: item.id,
            title: item.title,
            renderer: normalizeRenderer(item.renderer, options.renderer),
            tabComponent: item.componentName,
            contentComponent: item.componentName,
            params: { ...item, parentId: parent.id }
        }
        return item.id
    });

    return {
        type: 'leaf',
        size: getSize(boxSize, contentItem.width || contentItem.height) || size,
        visible: contentItem.content.length > 0 || contentItem.content.some(item => item.visible !== false),
        data: {
            id: getGroupId(visible),
            activeView: contentItem.content[0]?.id || '',
            hideHeader: contentItem.content.length === 1 && contentItem.content[0].showHeader === false,
            views: views
        }
    }
}

const getLeafNode = (contentItem, size, boxSize, parent, panels, getGroupId, options) => {
    const visible = contentItem.visible !== false;
    const data = {
        type: 'leaf',
        visible: true,
        size: getSize(boxSize, contentItem.width || contentItem.height) || size,
        data: {
            id: getGroupId(visible),
            activeView: contentItem.id,
            hideHeader: contentItem.showHeader === false,
            views: [contentItem.id]
        }
    };
    panels[contentItem.id] = {
        id: contentItem.id,
        title: contentItem.title,
        renderer: normalizeRenderer(contentItem.renderer, options.renderer),
        tabComponent: contentItem.componentName,
        contentComponent: contentItem.componentName,
        params: { ...contentItem, parentId: parent.id }
    }
    return data;
}

// Drop view ids missing from layout.panels; fromJSON throws on such orphans and reverts the
// whole layout to empty. Only leaves/groups emptied by pruning are dropped, so already-empty
// floating placeholders are kept and float/dock still work.
const pruneOrphanViews = layout => {
    if (!layout || !layout.panels) return;
    const has = id => Object.prototype.hasOwnProperty.call(layout.panels, id);
    // returns true if the data had views and pruning removed all of them
    const pruneViews = data => {
        if (!data || !Array.isArray(data.views)) return false;
        const before = data.views.length;
        data.views = data.views.filter(has);
        if (!has(data.activeView)) {
            data.activeView = data.views[0] ?? '';
        }
        return before > 0 && data.views.length === 0;
    };
    const walk = (node, parent) => {
        if (!node) return;
        if (node.type === 'leaf') {
            if (pruneViews(node.data) && parent) {
                parent.data = parent.data.filter(n => n !== node);
            }
        }
        else if (node.type === 'branch' && Array.isArray(node.data)) {
            [...node.data].forEach(child => walk(child, node));
            if (node.data.length === 0 && parent) {
                parent.data = parent.data.filter(n => n !== node);
            }
        }
    };
    walk(layout.grid?.root, null);
    if (Array.isArray(layout.floatingGroups)) {
        layout.floatingGroups = layout.floatingGroups.filter(fg => !pruneViews(fg.data));
    }
    // Edge groups carry their own serialized group; empty entries (nothing to show) are dropped too,
    // otherwise a refresh rebuilds a blank 35px strip.
    if (layout.edgeGroups) {
        Object.keys(layout.edgeGroups).forEach(position => {
            const entry = layout.edgeGroups[position];
            if (!entry?.group) {
                delete layout.edgeGroups[position];
                return;
            }
            pruneViews(entry.group);
            if (!entry.group.views?.length) {
                delete layout.edgeGroups[position];
            }
        });
        if (Object.keys(layout.edgeGroups).length === 0) {
            delete layout.edgeGroups;
        }
    }
};

// Strip maximize residue: drop maximizedNode and re-show non-empty hidden grid leaves
// (a maximized group's hidden siblings; floating placeholders are empty leaves, left as-is).
const normalizeMaximizeState = grid => {
    if (!grid) return;
    delete grid.maximizedNode;
    const walk = node => {
        if (!node) return;
        if (node.type === 'leaf') {
            if (node.visible === false && node.data?.views?.length > 0) {
                node.visible = true;
            }
        }
        else if (Array.isArray(node.data)) {
            node.data.forEach(walk);
        }
    };
    walk(grid.root);
};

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
    // 空边条不落盘，否则刷新后会被重新建出来。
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
                fg.position.width = group.params.currentPosition?.width || 500
            }
            if (fg.position.height > 0) {
                group.panels.forEach(panel => {
                    !panel.params.currentPosition && (panel.params.currentPosition = {})
                    panel.params.currentPosition.height = fg.position.height
                })
            }
            else {
                fg.position.height = group.params.currentPosition?.height || 350
            }
        })
    }
    const json = JSON.stringify({
        layout: gridJson,
        invisiblePanels: dockview.params.invisiblePanels,
        // 存档时的组件锁（undefined 会被省略）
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

// lockState 与当前 lock 不同才重算：非显式 isLock 面板（含 invisiblePanels）取 componentLock，
// 组 locked = 全局锁或显式 isLock=true；旧存档无 lockState 不处理（需手动点一次全局锁定统一）。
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

/**
 * @param {Object} layout
 * @param {Object} options
 * @param {Array}  invisiblePanels
 * @returns {Object}
 */
const syncLayoutWithOptions = (layout, options, invisiblePanels = []) => {
    const optionPanels = getPanelsFromOptions(options);
    const optionPanelByKey = new Map(optionPanels.map(p => [p.params.key, p]));
    const localIdByKey = new Map();
    Object.values(layout.panels).forEach(p => {
        if (p.params?.key) localIdByKey.set(p.params.key, p.id);
    });

    if (optionPanels.length === 0) {
        return layout;
    }

    const matchCount = [...optionPanelByKey.keys()].filter(key => localIdByKey.has(key)).length;
    if (matchCount === 0) {
        return getConfigFromContent(options);
    }

    const newLayout = JSON.parse(JSON.stringify(layout));
    const invisibleKeys = new Set((invisiblePanels || []).map(p => p.params?.key).filter(Boolean));

    for (const [key, optionPanel] of optionPanelByKey) {
        if (!localIdByKey.has(key)) continue;
        const localId = localIdByKey.get(key);
        const localPanel = newLayout.panels[localId];
        newLayout.panels[localId] = {
            ...localPanel,
            title: optionPanel.title ?? localPanel.title,
            tabComponent: optionPanel.tabComponent ?? localPanel.tabComponent,
            contentComponent: optionPanel.contentComponent ?? localPanel.contentComponent,
            renderer: optionPanel.renderer ?? localPanel.renderer,
            params: {
                ...localPanel.params,
                ...optionPanel.params,
                id: localId,
                visible: localPanel.params.visible,
                // keep remembered lock unless backend explicitly sends one
                isLock: optionPanel.params.isLock ?? localPanel.params.isLock
            }
        };
    }

    const keysToDelete = [...localIdByKey.keys()].filter(key => !optionPanelByKey.has(key));
    const idsToDelete = new Set(keysToDelete.map(key => localIdByKey.get(key)));
    if (idsToDelete.size > 0) {
        _removePanelIdsFromLayout(newLayout, idsToDelete);
    }

    const currentIdByKey = new Map(
        Object.values(newLayout.panels)
            .filter(p => p.params?.key)
            .map(p => [p.params.key, p.id])
    );
    const panelsToAdd = optionPanels.filter(p => !currentIdByKey.has(p.params.key) && !invisibleKeys.has(p.params.key));
    for (const optionPanel of panelsToAdd) {
        _insertPanelIntoLayout(newLayout, optionPanel, optionPanels, currentIdByKey);
        currentIdByKey.set(optionPanel.params.key, optionPanel.id);
    }

    return newLayout;
}

/**
 * @param {Object} layout
 * @param {Set<string>} idsToDelete
 */
const _removePanelIdsFromLayout = (layout, idsToDelete) => {
    for (const id of idsToDelete) {
        delete layout.panels[id];
    }

    const pruneNode = (node, parent) => {
        if (node.type === 'leaf') {
            // 只删本次删除后才变空的 leaf；本来就空的是钉起/浮起占位，取消钉起/回舱要用
            const before = node.data.views.length;
            node.data.views = node.data.views.filter(id => !idsToDelete.has(id));
            if (idsToDelete.has(node.data.activeView)) {
                node.data.activeView = node.data.views[0] ?? '';
            }
            if (before > 0 && node.data.views.length === 0 && parent) {
                parent.data = parent.data.filter(n => n !== node);
            }
        } else if (node.type === 'branch') {
            [...node.data].forEach(child => pruneNode(child, node));
            if (node.data.length === 0 && parent) {
                parent.data = parent.data.filter(n => n !== node);
            }
        }
    };
    pruneNode(layout.grid.root, null);

    if (layout.edgeGroups) {
        Object.keys(layout.edgeGroups).forEach(position => {
            const group = layout.edgeGroups[position]?.group;
            if (!group?.views) return;
            group.views = group.views.filter(id => !idsToDelete.has(id));
            if (idsToDelete.has(group.activeView)) {
                group.activeView = group.views[0] ?? '';
            }
            if (group.views.length === 0) {
                delete layout.edgeGroups[position];
            }
        });
    }

    if (layout.floatingGroups?.length) {
        layout.floatingGroups.forEach(fg => {
            if (!fg.data?.views) return;
            fg.data.views = fg.data.views.filter(id => !idsToDelete.has(id));
            if (idsToDelete.has(fg.data.activeView)) {
                fg.data.activeView = fg.data.views[0] ?? '';
            }
        });
        layout.floatingGroups = layout.floatingGroups.filter(fg => fg.data?.views?.length > 0);
    }
}

/**
 * @param {Object} layout
 * @param {Object} optionPanel
 * @param {Array}  optionPanels
 * @param {Map}    localIdByKey
 */
const _insertPanelIntoLayout = (layout, optionPanel, optionPanels, localIdByKey) => {
    layout.panels[optionPanel.id] = {
        id: optionPanel.id,
        title: optionPanel.title,
        tabComponent: optionPanel.tabComponent,
        contentComponent: optionPanel.contentComponent,
        params: { ...optionPanel.params }
    };

    const parentType = optionPanel.params.parentType;

    if (parentType === 'group') {
        const siblingLocalId = _findSiblingLocalId(optionPanel, optionPanels, localIdByKey);

        if (siblingLocalId) {
            const inserted = _insertIntoLeafWithSibling(layout.grid.root, siblingLocalId, optionPanel.id);
            if (inserted) return;

            if (layout.floatingGroups?.length) {
                for (const fg of layout.floatingGroups) {
                    if (fg.data?.views?.includes(siblingLocalId)) {
                        fg.data.views.push(optionPanel.id);
                        return;
                    }
                }
            }

            // 兄弟在边条（钉起）：跟入同一条并继承 edgeOrigin，取消钉起时一起回原占位组
            for (const position of EDGE_POSITIONS) {
                const edge = layout.edgeGroups?.[position]?.group;
                if (!edge?.views?.includes(siblingLocalId)) continue;
                edge.views.push(optionPanel.id);
                const origin = layout.panels[siblingLocalId]?.params?.edgeOrigin;
                if (origin) layout.panels[optionPanel.id].params.edgeOrigin = origin;
                return;
            }
        }
    }
    else {
        _createIndependentLeaf(layout, optionPanel, optionPanels, localIdByKey);
        return;
    }

    _appendToRootAsIndependentLeaf(layout, optionPanel);
}

const _findSiblingLocalId = (targetPanel, optionPanels, localIdByKey) => {
    const parentId = targetPanel.params.parentId;
    const siblings = optionPanels.filter(p =>
        p.params.key !== targetPanel.params.key &&
        p.params.parentId === parentId &&
        localIdByKey.has(p.params.key)
    );
    if (siblings.length > 0) return localIdByKey.get(siblings[0].params.key);

    const idx = optionPanels.findIndex(p => p.params.key === targetPanel.params.key);
    for (let i = idx - 1; i >= 0; i--) {
        if (localIdByKey.has(optionPanels[i].params.key)) return localIdByKey.get(optionPanels[i].params.key);
    }
    for (let i = idx + 1; i < optionPanels.length; i++) {
        if (localIdByKey.has(optionPanels[i].params.key)) return localIdByKey.get(optionPanels[i].params.key);
    }
    return null;
}

/**
 * @returns {boolean}
 */
const _insertIntoLeafWithSibling = (node, siblingId, newPanelId) => {
    if (node.type === 'leaf') {
        if (node.data.views.includes(siblingId)) {
            node.data.views.push(newPanelId);
            return true;
        }
        return false;
    }
    if (node.type === 'branch') {
        for (const child of node.data) {
            if (_insertIntoLeafWithSibling(child, siblingId, newPanelId)) return true;
        }
    }
    return false;
}



const _createIndependentLeaf = (layout, optionPanel, optionPanels, localIdByKey) => {
    const optionIndex = optionPanels.findIndex(p => p.params.key === optionPanel.params.key);
    const parentId = optionPanel.params.parentId;
    const siblingsInOptions = optionPanels.filter(p =>
        p.params.parentId === parentId &&
        localIdByKey.has(p.params.key)
    );

    if (siblingsInOptions.length > 0) {
        const firstSiblingKey = siblingsInOptions[0].params.key;
        const firstSiblingId = localIdByKey.get(firstSiblingKey);
        const inserted = _insertLeafNextToSibling(layout.grid.root, firstSiblingId, optionPanel.id);
        if (inserted) return;
    }

    const rootBranch = _findFirstBranch(layout.grid.root);
    if (rootBranch) {
        const newLeaf = {
            type: 'leaf',
            size: rootBranch.data.length > 0 ? rootBranch.data[0].size : 100,
            data: {
                id: Date.now() + Math.floor(Math.random() * 100) + '',
                activeView: optionPanel.id,
                views: [optionPanel.id]
            }
        };
        rootBranch.data.push(newLeaf);
        const avgSize = rootBranch.data.reduce((sum, leaf) => sum + leaf.size, 0) / rootBranch.data.length;
        rootBranch.data.forEach(leaf => leaf.size = avgSize);
    }
}

const _insertLeafNextToSibling = (node, siblingId, newPanelId) => {
    if (node.type === 'branch') {
        for (let i = 0; i < node.data.length; i++) {
            const child = node.data[i];
            if (child.type === 'leaf' && child.data.views.includes(siblingId)) {
                const newLeaf = {
                    type: 'leaf',
                    size: child.size,
                    data: {
                        id: Date.now() + Math.floor(Math.random() * 100) + '',
                        activeView: newPanelId,
                        views: [newPanelId]
                    }
                };
                node.data.splice(i + 1, 0, newLeaf);
                const avgSize = node.data.reduce((sum, leaf) => sum + leaf.size, 0) / node.data.length;
                node.data.forEach(leaf => leaf.size = avgSize);
                return true;
            } else if (child.type === 'branch') {
                if (_insertLeafNextToSibling(child, siblingId, newPanelId)) return true;
            }
        }
    }
    return false;
}

const _findFirstBranch = node => {
    if (node.type === 'branch') return node;
    if (node.type === 'leaf') return null;
    return null;
}

const _appendToRootAsIndependentLeaf = (layout, optionPanel) => {
    let targetBranch = layout.grid.root;
    if (targetBranch.type === 'leaf') {
        const newBranch = {
            type: 'branch',
            size: targetBranch.size,
            data: [targetBranch]
        };
        layout.grid.root = newBranch;
        targetBranch = newBranch;
    }

    const newLeaf = {
        type: 'leaf',
        size: targetBranch.data.length > 0 ? targetBranch.data[0].size : 100,
        data: {
            id: Date.now() + Math.floor(Math.random() * 100) + '',
            activeView: optionPanel.id,
            views: [optionPanel.id]
        }
    };

    targetBranch.data.push(newLeaf);

    const avgSize = targetBranch.data.reduce((sum, leaf) => sum + leaf.size, 0) / targetBranch.data.length;
    targetBranch.data.forEach(leaf => leaf.size = avgSize);
}

export { initDockviewFromConfig, saveConfig, syncLayoutWithOptions };
