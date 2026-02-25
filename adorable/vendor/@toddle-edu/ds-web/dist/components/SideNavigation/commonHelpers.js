import React, { cloneElement, isValidElement } from "react";
import cx from "classnames";
import { getShortcutEqualityStatus, fallbackShortcutObject, EQUAL, SHORTCUTS_NOT_SUPPORTED, SHORTCUTS_SUPPORTED, ADD_DEFAULT_SHORTCUTS, SKIP_DEFAULT_SHORTCUTS, ConditionalWrapper, } from "../../Utils/commonHelpers";
import { LeftArrowCircleOutlined, RightArrowCircleOutlined, } from "@toddle-edu/ds-icons";
import { IconButton } from "../../deprecated/Button";
import _some from "lodash/some";
import _map from "lodash/map";
import _get from "lodash/get";
import { MatchingText } from "../MatchingText";
export const opacityAnimationClasses = "custom-opacity opacity-0";
export const areOptionsEmpty = (options, key) => {
    const rootOption = options.find((option) => option.key === key);
    if (!rootOption || !rootOption.children)
        return true;
    const hasEmptyChildren = rootOption.children.length === 0;
    return hasEmptyChildren;
};
export const Divider = (props) => {
    const { theme = "light" } = props;
    const dividerClasses = cx("h-0.25 mx-5 my-3", theme === "light" ? "bg-neutral600" : "bg-surfaceDarkHover");
    return React.createElement("div", { className: dividerClasses });
};
export const DividerV2 = (props) => {
    const dividerClasses = cx("border-[0.5px] my-1 border-secondary");
    return React.createElement("div", { className: dividerClasses });
};
export const SiderSubmenuIcon = (props) => {
    const { direction = "left" } = props;
    return (React.createElement(IconButton, { variant: "plain", icon: direction === "left" ? (React.createElement(LeftArrowCircleOutlined, null)) : (React.createElement(RightArrowCircleOutlined, null)), className: direction === "left" ? "mr-0" : "ml-3", isCompact: true, size: "medium" }));
};
export const Separator = () => {
    const separatorClasses = "mb-1 border-[0.5px] border-secondary";
    return React.createElement("div", { className: separatorClasses });
};
export const getParentOptionKey = (key, keyedOptions, rootKey) => {
    var _a, _b, _c;
    // if key isn't available make rootKey as default parent
    if (!keyedOptions[key]) {
        return rootKey;
    }
    let tempRootNodeKey = key;
    do {
        const parentKey = (_b = (_a = keyedOptions[tempRootNodeKey]) === null || _a === void 0 ? void 0 : _a.parent) !== null && _b !== void 0 ? _b : "";
        if (!parentKey || !keyedOptions[parentKey]) {
            break;
        }
        tempRootNodeKey = parentKey;
    } while (tempRootNodeKey !== rootKey &&
        !((_c = keyedOptions[tempRootNodeKey]) === null || _c === void 0 ? void 0 : _c.isSliderSubmenu));
    return tempRootNodeKey;
};
export const renderAffixElement = (element, disabled, iconSize = "xx-small") => {
    var _a;
    if (!isValidElement(element))
        return element;
    const affixElement = element;
    const affixElementType = (_a = affixElement.type) === null || _a === void 0 ? void 0 : _a.displayName;
    if (affixElementType === "IconButton") {
        return cloneElement(affixElement, {
            size: "small",
            dsVersion: "2.0",
            disabled,
            variant: "neutral",
            type: "plain",
            isCompact: true,
        });
    }
    const getAffixElementSize = (() => {
        if (affixElementType === "Avatar") {
            return iconSize !== null && iconSize !== void 0 ? iconSize : "xx-small";
        }
        return "xx-small";
    })();
    const shouldWrapAffixElement = affixElementType !== "Avatar" && iconSize !== "xx-small";
    return (React.createElement(ConditionalWrapper, { condition: shouldWrapAffixElement, wrapper: (children) => (React.createElement("div", { className: "flex p-2 bg-surface-tertiary-enabled rounded-2" }, children)) }, React.cloneElement(affixElement, {
        size: getAffixElementSize,
        disabled,
    })));
};
/**
 * Returns whether the active item is a descendant of the current option or not
 * @param activeItemKey string value of the active item key
 * @param optionsKeys array of string values that are keys of the children of the current option
 * @param options flattened object of all options
 * @returns whether the active item is a descendant of the current option
 */
export const findIfActiveItemIsChild = (activeItemKey, optionsKeys, options) => {
    var _a, _b;
    for (const key of optionsKeys) {
        if (key === activeItemKey)
            return true;
        const children = (_b = (_a = options[key]) === null || _a === void 0 ? void 0 : _a.children) !== null && _b !== void 0 ? _b : [];
        if (!children || children.length === 0)
            continue;
        const isChild = findIfActiveItemIsChild(activeItemKey, children, options);
        if (isChild)
            return true;
    }
    return false;
};
export function toggleCascadingMenuOnClick(parentRef, clickTarget, setCascadingMenuState) {
    const isClickInsideCascadingMenuOption = parentRef &&
        parentRef.current &&
        parentRef.current.contains(clickTarget);
    setCascadingMenuState(isClickInsideCascadingMenuOption !== null && isClickInsideCascadingMenuOption !== void 0 ? isClickInsideCascadingMenuOption : false);
}
export const getShortcutSupportStatus = (options, footerOptions) => {
    const allOptions = options.concat(footerOptions);
    /**
     * We don't support shortcuts for SideNavigation containing slider submenus, ascading menus or accordion.
     */
    const isSliderSubmenuPresent = _some(allOptions, (option) => option.isSliderSubmenu);
    const isCascadingMenuPresent = _some(allOptions, (option) => option.isCascadingMenu);
    const isAccordionPresent = _some(allOptions, (option) => option.listType === "accordion");
    return isSliderSubmenuPresent || isCascadingMenuPresent || isAccordionPresent
        ? SHORTCUTS_NOT_SUPPORTED
        : SHORTCUTS_SUPPORTED;
};
export const getShouldAddDefaultShortcutsStatus = (options, footerOptions) => {
    if (getShortcutSupportStatus(options, footerOptions) === SHORTCUTS_NOT_SUPPORTED)
        return SKIP_DEFAULT_SHORTCUTS;
    const allOptions = options.concat(footerOptions);
    const areShortcutsProvided = _some(allOptions, (option) => Boolean(option.shortcut));
    if (areShortcutsProvided)
        return SKIP_DEFAULT_SHORTCUTS;
    return ADD_DEFAULT_SHORTCUTS;
};
export const getOptionsWithDefaultShortcuts = (options, footerOptions) => {
    let index = 0;
    const updatedOptions = _map(options, (option) => {
        if (option.tier === 1 && !option.isDivider && index <= 8) {
            index++;
            const newOption = Object.assign(Object.assign({}, option), { shortcut: {
                    code: `Digit${index}`,
                    label: `${index}`,
                } });
            return newOption;
        }
        return option;
    });
    const updatedFooterOptions = _map(footerOptions, (option) => {
        if (option.tier === 1 && !option.isDivider && index <= 8) {
            index++;
            const newOption = Object.assign(Object.assign({}, option), { shortcut: {
                    code: `Digit${index}`,
                    label: `${index}`,
                } });
            return newOption;
        }
        return option;
    });
    return { options: updatedOptions, footerOptions: updatedFooterOptions };
};
export const findOptionFromShortcut = (options, footerOptions, shortcut) => {
    const allOptions = options.concat(footerOptions);
    return allOptions.find((option) => {
        const { shortcut: optionShortcut = fallbackShortcutObject } = option;
        return getShortcutEqualityStatus(optionShortcut, shortcut) === EQUAL;
    });
};
export const checkIfInsideCascadingMenu = (options, key) => {
    const parentKey = _get(options, [key, "parent"], null);
    if (!parentKey)
        return false;
    const isParentCascadingMenu = _get(options, [parentKey, "isCascadingMenu"], false);
    if (isParentCascadingMenu)
        return true;
    return checkIfInsideCascadingMenu(options, parentKey);
};
export const addCascadingMenuFieldToRootOption = (options) => {
    const rootOption = options[0];
    const updatedRootOption = Object.assign(Object.assign({}, rootOption), { isCascadingMenu: true });
    return [updatedRootOption, ...options.slice(1)];
};
/**
 * if the matching text is enabled, it returns the original text with highlighted matching part
 * otherwise, it returns the original text
 * @param isMatchingTextEnabled whether to highlight the matching text or not
 * @param text the original text to be displayed
 * @param token the text-part to be highlighted
 * @returns original text or the text with highlighted matching part
 */
export const getTextWithMatchingText = (isMatchingTextEnabled, text, token, size = "medium") => {
    if (isValidElement(text) || !isMatchingTextEnabled)
        return text;
    return (React.createElement(MatchingText, { dsVersion: "2.0", searchText: token, text: text, size: size }));
};
/**
 * Determines if an accordion should be expanded based on whether the selected item is inside it
 * @param accordionKey the key of the accordion option
 * @param selectedOptionKey the key of the currently selected option
 * @param options the flattened object of all options
 * @returns true if the accordion should be expanded, false otherwise
 */
export const shouldExpandAccordion = (accordionKey, selectedOptionKey, options) => {
    var _a, _b;
    if (!selectedOptionKey || !accordionKey || !(options === null || options === void 0 ? void 0 : options[accordionKey])) {
        return false;
    }
    const accordionChildren = (_b = (_a = options[accordionKey]) === null || _a === void 0 ? void 0 : _a.children) !== null && _b !== void 0 ? _b : [];
    if (accordionChildren.length === 0) {
        return false;
    }
    // Check if the selected item is a direct child or descendant of this accordion
    return findIfActiveItemIsChild(selectedOptionKey, accordionChildren, options);
};
//# sourceMappingURL=commonHelpers.js.map