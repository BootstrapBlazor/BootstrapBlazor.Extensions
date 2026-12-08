// Pure helpers that build, merge, prune and normalize DockView layout JSON.
import { getOptionPanels, getRootContent, normalizeRenderer } from "./dockview-panel.js"

const EDGE_POSITIONS = ['left', 'right', 'top', 'bottom']

const buildLayoutFromContent = options => {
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

    const gridRoot = root.type === 'branch' ? root : { type: 'branch', size: root.size, data: [root] }
    return {
        activeGroup: pickActiveGroup(groups),
        grid: { width, height, orientation, root: gridRoot },
        panels
    }
}

const pickActiveGroup = groups => {
    const second = groups[1];
    if (second?.visible) return second.id;
    return groups.find(g => g.visible)?.id ?? '';
}

const mergeLayoutWithOptions = (config, options) => {
    const { layout, invisiblePanels } = config;
    // Clean invisiblePanels before merging, so sync's panelsToAdd can re-add the cleaned channels
    const optionKeys = new Set(getOptionPanels(options).map(p => p.params?.key).filter(Boolean));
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

// Drop view ids rejected by `keep` from one leaf/group view list, fixing activeView.
// Returns true when the list had views and pruning removed all of them.
const pruneViewIds = (data, keep) => {
    if (!data || !Array.isArray(data.views)) return false;
    const before = data.views.length;
    data.views = data.views.filter(keep);
    if (!keep(data.activeView)) {
        data.activeView = data.views[0] ?? '';
    }
    return before > 0 && data.views.length === 0;
};

// Prune grid leaves/branches emptied by `pruneViewIds`.
const pruneGridViews = (root, keep) => {
    const walk = (node, parent) => {
        if (!node) return;
        if (node.type === 'leaf') {
            if (pruneViewIds(node.data, keep) && parent) {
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
    walk(root, null);
};

const removeEmptyEdgeGroups = layout => {
    if (!layout.edgeGroups) return;
    Object.keys(layout.edgeGroups).forEach(position => {
        if (!layout.edgeGroups[position]?.group?.views?.length) {
            delete layout.edgeGroups[position];
        }
    });
    if (Object.keys(layout.edgeGroups).length === 0) {
        delete layout.edgeGroups;
    }
};

// Drop view ids missing from layout.panels; fromJSON throws on such orphans and reverts the
// whole layout to empty. Only leaves/groups emptied by pruning are dropped, so already-empty
// floating placeholders are kept and float/dock still work.
const pruneOrphanViews = layout => {
    if (!layout || !layout.panels) return;
    const has = id => Object.prototype.hasOwnProperty.call(layout.panels, id);
    pruneGridViews(layout.grid?.root, has);
    if (Array.isArray(layout.floatingGroups)) {
        layout.floatingGroups = layout.floatingGroups.filter(fg => !pruneViewIds(fg.data, has));
    }
    if (layout.edgeGroups) {
        Object.keys(layout.edgeGroups).forEach(position => {
            const entry = layout.edgeGroups[position];
            if (entry?.group) pruneViewIds(entry.group, has);
        });
        removeEmptyEdgeGroups(layout);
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


const syncLayoutWithOptions = (layout, options, invisiblePanels = []) => {
    const optionPanels = getOptionPanels(options);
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
        return buildLayoutFromContent(options);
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
    // visible=false content is treated as closed: never re-add it from a saved layout.
    const panelsToAdd = optionPanels.filter(p => !currentIdByKey.has(p.params.key) && !invisibleKeys.has(p.params.key) && p.params.visible !== false);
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

    const keep = id => !idsToDelete.has(id);
    pruneGridViews(layout.grid.root, keep);

    if (layout.edgeGroups) {
        Object.keys(layout.edgeGroups).forEach(position => {
            const group = layout.edgeGroups[position]?.group;
            if (!group?.views) return;
            pruneViewIds(group, keep);
            if (group.views.length === 0) {
                delete layout.edgeGroups[position];
            }
        });
    }

    if (layout.floatingGroups?.length) {
        layout.floatingGroups.forEach(fg => {
            if (fg.data?.views) pruneViewIds(fg.data, keep);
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

// Module-scoped nonce keeps generated ids unique across merges, empty placeholders and page reloads.
const LEAF_GROUP_ID_NONCE = Math.random().toString(36).slice(2, 10)
let leafGroupIdSeq = 0

const makeLeaf = (viewId, size) => ({
    type: 'leaf',
    size,
    data: {
        id: `bb-view-${LEAF_GROUP_ID_NONCE}-${leafGroupIdSeq++}`,
        activeView: viewId,
        views: [viewId]
    }
});

const rebalanceSizes = branch => {
    const avgSize = branch.data.reduce((sum, leaf) => sum + leaf.size, 0) / branch.data.length;
    branch.data.forEach(leaf => leaf.size = avgSize);
};

const _createIndependentLeaf = (layout, optionPanel, optionPanels, localIdByKey) => {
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
        rootBranch.data.push(makeLeaf(optionPanel.id, rootBranch.data.length > 0 ? rootBranch.data[0].size : 100));
        rebalanceSizes(rootBranch);
    }
}

const _insertLeafNextToSibling = (node, siblingId, newPanelId) => {
    if (node.type === 'branch') {
        for (let i = 0; i < node.data.length; i++) {
            const child = node.data[i];
            if (child.type === 'leaf' && child.data.views.includes(siblingId)) {
                node.data.splice(i + 1, 0, makeLeaf(newPanelId, child.size));
                rebalanceSizes(node);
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

    targetBranch.data.push(makeLeaf(optionPanel.id, targetBranch.data.length > 0 ? targetBranch.data[0].size : 100));
    rebalanceSizes(targetBranch);
}

export { EDGE_POSITIONS, buildLayoutFromContent, mergeLayoutWithOptions, syncLayoutWithOptions, pruneOrphanViews, normalizeMaximizeState, removeEmptyEdgeGroups };
