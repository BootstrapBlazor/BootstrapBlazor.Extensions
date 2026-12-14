// Panel content component plus title/close helpers and option-panel parsing.
import { getIcon } from "./dockview-icon.js"

const addClassTokens = (element, classNames) => {
    classNames?.split(/\s+/).filter(Boolean).forEach(name => element.classList.add(name));
}

export class DockviewPanelContent {
    constructor(option) {
        this.option = option
    }

    init(parameter) {
        const { params, api: { panel, accessor: { params: { template } } } } = parameter;
        const { titleClass, titleWidth, class: panelClass, key, title } = params;
        const { tab, content } = panel.view

        if (template) {
            this._element = key
                ? template.querySelector(`[data-bb-key="${key}"]`)
                : (template.querySelector(`#${this.option.id}`) ?? template.querySelector(`[data-bb-title="${title}"]`))
        }

        if (titleClass) {
            addClassTokens(tab._content, titleClass);
        }
        if (titleWidth) {
            tab._content.style.width = `${titleWidth}px`;
        }
        if (panelClass) {
            addClassTokens(content.element, panelClass);
        }
    }

    get element() {
        return this._element;
    }
}

const updateCloseButton = panel => {
    const showClose = panel.params.showClose ?? panel.accessor.params.options.showClose;
    const tabEle = panel.view.tab.element
    if (showClose) {
        tabEle.classList.remove('dv-tab-on')
        const closeButton = panel.view.tab.action;
        if (closeButton) {
            const closeIcon = getIcon('close', false);
            if (closeIcon) {
                closeButton.replaceChildren(closeIcon);
            }
        }
    }
    else {
        tabEle.classList.add('dv-tab-on')
    }
}

const updateTitle = panel => {
    const tabEle = panel.view.tab.element;
    const contents = [...panel.view.content.element.children];
    const titleElement = contents.find(i => i.classList.contains('bb-dockview-item-title'));
    if (titleElement) {
        const { titleClass, titleWidth } = panel.params;
        if (titleClass) {
            addClassTokens(titleElement, titleClass);
        }
        if (titleWidth) {
            titleElement.style.width = `${titleWidth}px`;
        }
        tabEle.replaceChild(titleElement, panel.view.tab._content);
        panel.titleMenuEle = titleElement;
    }
    else {
        const titleBarElement = contents.find(i => i.classList.contains('bb-dockview-item-title-icon'));
        if (titleBarElement) {
            titleBarElement.removeAttribute('title');
            tabEle.insertAdjacentElement("afterbegin", titleBarElement);
            panel.titleMenuEle = titleBarElement;
        }
    }
}

export const getRootContent = options => options.content.find(c => c.layoutName === options.layoutName) || options.content[0]

const normalizeRenderer = (renderer, fallback) => {
    if (fallback === 'onlyWhenVisible' && renderer === 'always') return 'onlyWhenVisible';

    return renderer || fallback;
}

const getOptionPanels = options => {
    const rootContent = getRootContent(options)
    return rootContent ? getPanels(rootContent, options) : []
}

const getPanels = (contentItem, options, parent = {}, panels = []) => {
    if (contentItem.type === 'component') {
        panels.push({
            id: contentItem.id,
            groupId: contentItem.groupId,
            title: contentItem.title,
            renderer: normalizeRenderer(contentItem.renderer, options.renderer),
            tabComponent: contentItem.componentName,
            contentComponent: contentItem.componentName,
            params: { ...contentItem, parentType: parent.type, parentId: parent.id }
        });
    }
    else {
        contentItem.content?.forEach(item => getPanels(item, options, contentItem, panels))
    }
    return panels
}

const findPanelByContent = (panels, content) => {
    const key = content.params?.key
    return panels.find(p => (key && p.params?.key)
        ? p.params.key === key
        : p.id === content.id || p.title === content.title)
}

export const movePanelContentToTemplate = (panel, titleMenu = false) => {
    const dockview = panel.accessor
    if (panel.view.content.element) {
        if (titleMenu && panel.titleMenuEle) {
            panel.view.content.element.append(panel.titleMenuEle)
        }
        if (dockview.params.template) {
            dockview.params.template.append(panel.view.content.element)
        }
    }
}

export { updateCloseButton, updateTitle, getOptionPanels, findPanelByContent, normalizeRenderer };