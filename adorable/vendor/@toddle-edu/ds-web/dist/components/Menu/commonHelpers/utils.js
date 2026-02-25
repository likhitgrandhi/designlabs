import React, { cloneElement, isValidElement, useCallback, useEffect, } from "react";
import cx from "classnames";
import { SearchOutlined } from "@toddle-edu/ds-icons";
// Common Components
import { RadioButton } from "../../../deprecated/RadioButton";
import { Avatar } from "../../../deprecated/Avatar";
import { MenuCheckbox } from "../MenuCheckbox";
import { ConditionalWrapper, getTestId } from "../../../Utils/commonHelpers";
export const SELECT_ALL_KEY = "select-all";
export const SELECT_ALL_DIVIDER_KEY = "select-all-divider";
/**
 * Finds the grandparent key for grouped children by traversing the collection.
 */
export const findRootParentKey = (collection, parentKey) => {
    if (!collection)
        return parentKey;
    // Find the parent (section) item in the collection
    for (const item of collection) {
        if (item.key === parentKey && item.props.parent) {
            return item.props.parent;
        }
    }
    return parentKey; // Return the original parent key if no grandparent found
};
export const getSectionSelectionType = (collection, parentKey) => {
    if (!collection)
        return "checkbox";
    for (const item of collection) {
        if (item.type === "section" &&
            item.key === parentKey &&
            item.props.selectionType) {
            return item.props.selectionType;
        }
    }
    return "checkbox";
};
export const getCheckboxState = (collection, parent, selectedItemKeys, itemKey, flatSelectionMode = false) => {
    // Flat selection mode: simple array-based selection
    if (flatSelectionMode) {
        const currentSelectedKeys = Array.isArray(selectedItemKeys)
            ? selectedItemKeys
            : [];
        const allSelectableKeys = getSelectableKeysFromCollection(collection);
        // Handle select-all option
        if (itemKey === SELECT_ALL_KEY) {
            const isItemSelected = currentSelectedKeys.length > 0 &&
                allSelectableKeys.length === currentSelectedKeys.length;
            const isIndeterminate = currentSelectedKeys.length > 0 && !isItemSelected;
            return { isItemSelected, isIndeterminate };
        }
        // Handle regular menu items
        const isItemSelected = currentSelectedKeys.includes(itemKey);
        return { isItemSelected, isIndeterminate: false };
    }
    // Hierarchical selection mode (original behavior)
    if (!parent) {
        return { isSelected: false, isIndeterminate: false };
    }
    const hierarchicalKeys = selectedItemKeys;
    const rootParentKey = findRootParentKey(collection, parent) || parent;
    const currentSelectedKeys = hierarchicalKeys[rootParentKey] || [];
    const allSelectableKeys = getSelectableKeysFromCollection(collection);
    // Handle select-all option
    if (itemKey === SELECT_ALL_KEY) {
        const isItemSelected = currentSelectedKeys.length > 0 &&
            allSelectableKeys.length === currentSelectedKeys.length;
        const isIndeterminate = currentSelectedKeys.length > 0 && !isItemSelected;
        return { isItemSelected, isIndeterminate };
    }
    // Handle regular menu items - only checked/unchecked state
    const isItemSelected = currentSelectedKeys.includes(itemKey);
    return { isItemSelected, isIndeterminate: false };
};
/**
 * Determines if a section is the last section in the collection.
 */
export const getIsLastSection = (collection, sectionKey) => {
    const collectionArray = Array.from(collection);
    const lastSection = collectionArray[collectionArray.length - 1];
    return lastSection.key === sectionKey;
};
/**
 * Returns the count of selected keys for a given item key.
 * Only shows badges for root-level items (submenuLevel = 0) that have nested submenus.
 * Note: Badge count is only relevant for hierarchical selection mode (FilterMenu).
 */
export const getBadgeCount = (currentSelectedKeys, itemKey, submenuLevel = 0) => {
    // Only show badges at root level (submenuLevel = 0)
    if (submenuLevel !== 0) {
        return 0;
    }
    // Badge count is not applicable for flat selection mode
    if (Array.isArray(currentSelectedKeys)) {
        return 0;
    }
    const selectedKeys = currentSelectedKeys === null || currentSelectedKeys === void 0 ? void 0 : currentSelectedKeys[itemKey !== null && itemKey !== void 0 ? itemKey : ""];
    const count = selectedKeys === null || selectedKeys === void 0 ? void 0 : selectedKeys.length;
    return count;
};
/**
 * Handles "Select All" functionality for menu items.
 * Supports both flat and hierarchical selection modes.
 * Toggles between selecting all selectable items or deselecting all items.
 */
const handleSelectAll = (collection, parent, onChange, selectedItemKeys, flatSelectionMode = false) => {
    if (!onChange)
        return;
    const selectableKeys = getSelectableKeysFromCollection(collection);
    if (selectableKeys.length === 0)
        return;
    // Flat selection mode: simple array-based selection
    if (flatSelectionMode) {
        const currentSelectedKeys = Array.isArray(selectedItemKeys)
            ? selectedItemKeys
            : [];
        const areAllSelected = selectableKeys.every((key) => currentSelectedKeys.includes(key));
        if (areAllSelected) {
            // Deselect all
            onChange([]);
        }
        else {
            // Select all selectable keys
            onChange(selectableKeys);
        }
        return;
    }
    // Hierarchical selection mode (original behavior)
    if (!parent)
        return;
    const hierarchicalKeys = selectedItemKeys;
    const rootParentKey = findRootParentKey(collection, parent) || parent;
    const currentSelectedKeys = hierarchicalKeys[rootParentKey] || [];
    const areAllSelected = selectableKeys.every((key) => currentSelectedKeys.includes(key));
    // Create a new object to avoid mutating the original
    const updatedSelectedKeys = Object.assign({}, hierarchicalKeys);
    if (areAllSelected) {
        // Deselect all - remove the parent key entirely
        delete updatedSelectedKeys[rootParentKey];
    }
    else {
        // Select all selectable keys
        updatedSelectedKeys[rootParentKey] = selectableKeys;
    }
    onChange(updatedSelectedKeys);
};
/**
 * Extracts all selectable keys from the collection, excluding disabled items and select-all.
 */
const getSelectableKeysFromCollection = (collection) => {
    var _a, _b;
    const selectableKeys = [];
    // Use keyMap to iterate through all items including nested options
    const itemMap = collection.keyMap;
    for (const [key, item] of itemMap) {
        // Skip select-all items, dividerKeys, disabled items, and dividers
        const shouldSkipItem = key === SELECT_ALL_KEY ||
            key === SELECT_ALL_DIVIDER_KEY ||
            ((_a = item.props) === null || _a === void 0 ? void 0 : _a.isDisabled) ||
            ((_b = item.props) === null || _b === void 0 ? void 0 : _b.isDivider);
        if (shouldSkipItem)
            continue;
        // For section items, react-aria automatically handles nested structure
        // We only need to check if it's a selectable item (not a section header)
        if (item.type !== "section") {
            selectableKeys.push(key);
        }
    }
    return selectableKeys;
};
/**
 * Manages individual item selection with support for radio/checkbox modes.
 * Supports both flat and hierarchical selection modes.
 * React-aria's useMenuItem hook handles basic selection, but we need custom
 * logic for our grouped selection model where items are organized by parent keys.
 * Also handles radio button behavior where only one item can be selected per group.
 * For section-level radio, only items within that section are affected.
 */
export const handleItemSelection = (options) => {
    const { collection, itemKey, parent, selectionType, isItemSelected, selectedItemKeys, onChange, flatSelectionMode = false, } = options;
    if (!onChange)
        return;
    if (itemKey === SELECT_ALL_KEY) {
        handleSelectAll(collection, parent, onChange, selectedItemKeys, flatSelectionMode);
        return;
    }
    // Flat selection mode: simple array-based selection
    if (flatSelectionMode) {
        const currentSelectedKeys = Array.isArray(selectedItemKeys)
            ? selectedItemKeys
            : [];
        if (selectionType === "radio") {
            // For radio in flat mode, select only this item
            onChange([itemKey]);
            return;
        }
        // Checkbox behavior
        if (isItemSelected) {
            onChange(currentSelectedKeys.filter((key) => key !== itemKey));
        }
        else {
            onChange([...currentSelectedKeys, itemKey]);
        }
        return;
    }
    // Hierarchical selection mode (original behavior)
    if (!parent)
        return;
    const hierarchicalKeys = selectedItemKeys;
    const rootParentKey = findRootParentKey(collection, parent) || parent;
    const newSelectedKeys = Object.assign({}, hierarchicalKeys);
    if (selectionType === "radio") {
        const sectionSelectionType = getSectionSelectionType(collection, parent);
        // Menu-level radio: clear all items and select only this one
        if (sectionSelectionType !== "radio" || parent === rootParentKey) {
            newSelectedKeys[rootParentKey] = [itemKey];
            onChange(newSelectedKeys);
            return;
        }
        // Section-level radio: only clear items from the same section
        const parentKeys = newSelectedKeys[rootParentKey] || [];
        const sectionItems = getSectionItems(collection, parent);
        // Remove all items from this section
        const filteredKeys = parentKeys.filter((key) => !sectionItems.includes(key));
        // Add the newly selected item
        newSelectedKeys[rootParentKey] = [...filteredKeys, itemKey];
        onChange(newSelectedKeys);
        return;
    }
    // Checkbox behavior (unchanged)
    const parentKeys = newSelectedKeys[rootParentKey] || [];
    if (isItemSelected) {
        const newKeys = parentKeys.filter((key) => key !== itemKey);
        if (newKeys.length > 0) {
            newSelectedKeys[rootParentKey] = newKeys;
        }
        else {
            delete newSelectedKeys[rootParentKey];
        }
    }
    else {
        newSelectedKeys[rootParentKey] = [...parentKeys, itemKey];
    }
    onChange(newSelectedKeys);
};
/**
 * Gets all item keys that belong to a specific section
 */
const getSectionItems = (collection, sectionKey) => {
    var _a;
    const sectionItems = [];
    // Find the section in the collection
    for (const [key, item] of collection.keyMap) {
        if (((_a = item.props) === null || _a === void 0 ? void 0 : _a.parent) === sectionKey && item.type !== "section") {
            sectionItems.push(key);
        }
    }
    return sectionItems;
};
/**
 * Gets all selectable (non-disabled) child keys for a section
 * Used for section header checkbox functionality
 */
export const getSectionSelectableChildKeys = (collection, sectionKey) => {
    var _a, _b;
    const selectableKeys = [];
    // Get the section node from the collection
    const sectionNode = collection.keyMap.get(sectionKey);
    if (!sectionNode || sectionNode.type !== "section") {
        return selectableKeys;
    }
    // Iterate through the section's childNodes to get direct children
    for (const childNode of sectionNode.childNodes) {
        const isNotDisabled = !((_a = childNode.props) === null || _a === void 0 ? void 0 : _a.isDisabled);
        const isNotDivider = !((_b = childNode.props) === null || _b === void 0 ? void 0 : _b.isDivider);
        const isNotSelectAll = childNode.key !== SELECT_ALL_KEY &&
            childNode.key !== SELECT_ALL_DIVIDER_KEY;
        if (isNotDisabled && isNotDivider && isNotSelectAll) {
            selectableKeys.push(childNode.key);
        }
    }
    return selectableKeys;
};
/**
 * Gets the checkbox state for a section header
 * Returns whether all children are selected and if in indeterminate state
 * Supports both flat and hierarchical selection modes
 */
export const getSectionHeaderCheckboxState = (collection, sectionKey, selectedItemKeys, flatSelectionMode = false) => {
    var _a;
    const selectableChildKeys = getSectionSelectableChildKeys(collection, sectionKey);
    if (selectableChildKeys.length === 0) {
        return { isSelected: false, isIndeterminate: false };
    }
    // Flat selection mode: simple array check
    if (flatSelectionMode) {
        const currentSelectedKeys = Array.isArray(selectedItemKeys)
            ? selectedItemKeys
            : [];
        const selectedChildKeys = selectableChildKeys.filter((key) => currentSelectedKeys.includes(key));
        const allSelected = selectedChildKeys.length === selectableChildKeys.length;
        const someSelected = selectedChildKeys.length > 0 && !allSelected;
        return {
            isSelected: allSelected,
            isIndeterminate: someSelected,
        };
    }
    // Hierarchical selection mode (original behavior)
    const hierarchicalKeys = selectedItemKeys;
    const sectionItem = collection.keyMap.get(sectionKey);
    const rootParentKey = ((_a = sectionItem === null || sectionItem === void 0 ? void 0 : sectionItem.props) === null || _a === void 0 ? void 0 : _a.parent) || sectionKey;
    const currentSelectedKeys = hierarchicalKeys[rootParentKey] || [];
    const selectedChildKeys = selectableChildKeys.filter((key) => currentSelectedKeys.includes(key));
    const allSelected = selectedChildKeys.length === selectableChildKeys.length;
    const someSelected = selectedChildKeys.length > 0 && !allSelected;
    return {
        isSelected: allSelected,
        isIndeterminate: someSelected,
    };
};
/**
 * Handles section header checkbox selection
 * Selects all children if none/some are selected, deselects all if all are selected
 * Supports both flat and hierarchical selection modes
 */
export const handleSectionHeaderSelection = (collection, sectionKey, selectedItemKeys, onChange, flatSelectionMode = false) => {
    var _a;
    const selectableChildKeys = getSectionSelectableChildKeys(collection, sectionKey);
    if (selectableChildKeys.length === 0) {
        return;
    }
    const { isSelected } = getSectionHeaderCheckboxState(collection, sectionKey, selectedItemKeys, flatSelectionMode);
    // Flat selection mode: simple array operations
    if (flatSelectionMode) {
        const currentSelectedKeys = Array.isArray(selectedItemKeys)
            ? selectedItemKeys
            : [];
        if (isSelected) {
            // Deselect all children of this section
            const remainingKeys = currentSelectedKeys.filter((key) => !selectableChildKeys.includes(key));
            onChange(remainingKeys);
        }
        else {
            // Select all children (whether currently none or some are selected)
            const keysToAdd = selectableChildKeys.filter((key) => !currentSelectedKeys.includes(key));
            onChange([...currentSelectedKeys, ...keysToAdd]);
        }
        return;
    }
    // Hierarchical selection mode (original behavior)
    const hierarchicalKeys = selectedItemKeys;
    const sectionItem = collection.keyMap.get(sectionKey);
    const rootParentKey = ((_a = sectionItem === null || sectionItem === void 0 ? void 0 : sectionItem.props) === null || _a === void 0 ? void 0 : _a.parent) || sectionKey;
    const currentSelectedKeys = hierarchicalKeys[rootParentKey] || [];
    const newSelectedKeys = Object.assign({}, hierarchicalKeys);
    if (isSelected) {
        // Deselect all children of this section
        const remainingKeys = currentSelectedKeys.filter((key) => !selectableChildKeys.includes(key));
        if (remainingKeys.length > 0) {
            newSelectedKeys[rootParentKey] = remainingKeys;
        }
        else {
            delete newSelectedKeys[rootParentKey];
        }
    }
    else {
        // Select all children (whether currently none or some are selected)
        const keysToAdd = selectableChildKeys.filter((key) => !currentSelectedKeys.includes(key));
        newSelectedKeys[rootParentKey] = [...currentSelectedKeys, ...keysToAdd];
    }
    onChange(newSelectedKeys);
};
/**
 * Main processing function that prepares menu items for react-aria's TreeState.
 * React-aria requires items to have consistent props and structure. This function
 * ensures all items receive necessary props to create the final collection that TreeState can manage.
 * It processes each item individually and adds required props for selection, pinning, and other features.
 * For grouped items with nested options, recursively processes child items as well.
 */
export const processMenuItems = (items, props) => {
    const extractedProps = extractItemProps(props);
    const processedItems = items.map((item) => {
        const baseItem = Object.assign(Object.assign({}, item), extractedProps);
        // Recursively process nested options for grouped items
        if (item.options && item.options.length > 0) {
            baseItem.options = item.options.map((childItem) => (Object.assign(Object.assign({}, childItem), extractedProps)));
        }
        return baseItem;
    });
    return processedItems;
};
/**
 * Extracts relevant props from the menu component for individual items.
 * React-aria doesn't automatically pass menu-level props to individual items.
 * This function selects the specific props that items need for their functionality.
 */
const extractItemProps = (props) => {
    const { isPinEnabled, hasMultilineOptions, onChange, onPinKeysChange, selectedItemKeys, onSubMenuChange, testId, } = props;
    return {
        isPinEnabled,
        hasMultilineOptions,
        onChange,
        onPinKeysChange,
        selectedItemKeys,
        onSubMenuChange,
        testId,
    };
};
/**
 * Checks if any item or its nested options has selectionType: "radio"
 */
export const hasRadioSelectionType = (items) => {
    return items.some((item) => {
        if (item.selectionType === "radio")
            return true;
        if (item.options) {
            return item.options.some((option) => option.selectionType === "radio");
        }
        return false;
    });
};
const hasNoPrefix = ({ prefix }) => !prefix;
export function areAllPrefixElementsAbsent(items) {
    return items.every((item) => {
        var _a;
        // check the item itself
        if (!hasNoPrefix(item))
            return false;
        // check any sub-options
        const subOptions = (_a = item.options) !== null && _a !== void 0 ? _a : [];
        return subOptions.every(hasNoPrefix);
    });
}
/**
 * Checks if any child node in a section has a prefix element.
 * Used to determine checkbox positioning in section headers.
 */
export function hasSectionChildrenPrefix(collection, sectionKey) {
    var _a;
    const sectionNode = collection.keyMap.get(sectionKey);
    if (!sectionNode || sectionNode.type !== "section") {
        return false;
    }
    // Check if any child node has a prefix
    for (const childNode of sectionNode.childNodes) {
        if ((_a = childNode.props) === null || _a === void 0 ? void 0 : _a.prefix) {
            return true;
        }
    }
    return false;
}
export const getTabIndex = (isDisabled) => {
    if (isDisabled) {
        return undefined;
    }
    return 0;
};
/**
 * Renders the appropriate selection control (checkbox/radio) for menu items.
 */
export const renderSelectionItem = (props) => {
    const { selectionType, isDisabled, isItemSelected, isIndeterminate = false, } = props;
    switch (selectionType) {
        case "radio":
            return (React.createElement(RadioButton, { dsVersion: "2.0", disabled: isDisabled, checked: isItemSelected, tabIndex: -1 }));
        case "checkbox": {
            return (React.createElement(MenuCheckbox, { disabled: isDisabled, isChecked: isItemSelected, isIndeterminate: isIndeterminate }));
        }
        default:
            return null;
    }
};
/**
 * Sets up infinite scroll behavior for the submenu
 */
export const useScrollEndDetection = (scrollContainerRef, onScrollEnd, activeSubmenuKey) => {
    const handleScroll = useCallback(() => {
        const overflowingContainer = scrollContainerRef.current;
        if (!overflowingContainer)
            return;
        const { scrollHeight, clientHeight, scrollTop } = overflowingContainer;
        // Trigger when user has scrolled to within 1px of the bottom
        if (scrollHeight - clientHeight - scrollTop < 1) {
            onScrollEnd && onScrollEnd(activeSubmenuKey !== null && activeSubmenuKey !== void 0 ? activeSubmenuKey : undefined);
        }
    }, [onScrollEnd, activeSubmenuKey, scrollContainerRef]);
    useEffect(() => {
        const overflowingContainer = scrollContainerRef.current;
        if (!overflowingContainer || !onScrollEnd)
            return;
        overflowingContainer.addEventListener("scroll", handleScroll);
        return () => {
            overflowingContainer.removeEventListener("scroll", handleScroll);
        };
    }, [handleScroll, onScrollEnd, scrollContainerRef]);
};
/**
 * Determines the prefix size for a single option item
 */
const getPrefixSizeFromOption = (option) => {
    const { isDivider, iconSize, subText } = option;
    if (isDivider)
        return null;
    if (iconSize)
        return iconSize;
    if (subText)
        return "large";
    return "small";
};
/**
 * Checks the next non-divider, non-section-header item to determine the prefix size
 * If the next item is a section, checks its first child's prefix
 */
export const checkNextItemPrefixSize = (items) => {
    for (const item of items) {
        const { isDivider, options } = item;
        // Skip dividers
        if (isDivider)
            continue;
        // If item has nested options (is a section), check the first child
        if (options === null || options === void 0 ? void 0 : options.length) {
            for (const childOption of options) {
                const size = getPrefixSizeFromOption(childOption);
                if (size !== null)
                    return size;
            }
        }
        // Check the item itself if it's not a section
        const size = getPrefixSizeFromOption(item);
        if (size !== null)
            return size;
    }
    return "small";
};
/**
 * Creates the "Select All" option configuration
 */
export const getSelectAllOption = (targetKey, allOptionsLabel, allOptionsPrefix, items) => {
    return {
        key: SELECT_ALL_KEY,
        label: allOptionsLabel,
        parent: targetKey,
        prefix: allOptionsPrefix,
        iconSize: checkNextItemPrefixSize(items),
    };
};
/**
 * Creates the default avatar prefix for the "Select All" option
 * Returns undefined if items already have prefix elements to maintain consistency
 * Calculates the appropriate size based on the next item's prefix size
 */
export const getSelectAllPrefix = (items, parentOptionPrefix) => {
    // Don't show prefix if other items already have prefixes to avoid inconsistency
    if (areAllPrefixElementsAbsent(items)) {
        return undefined;
    }
    // Calculate the prefix size based on the next item
    const prefixSize = checkNextItemPrefixSize(items);
    // Map prefix size to avatar size
    const avatarSize = prefixSize === "large" ? "medium" : "xx-small";
    // Use parent option's prefix or default group avatar with calculated size
    return (parentOptionPrefix !== null && parentOptionPrefix !== void 0 ? parentOptionPrefix : (React.createElement(Avatar, { dsVersion: "2.0", iconType: "group", color: "violet", size: avatarSize })));
};
export const RenderPrefixElement = ({ prefix, isDisabled = false, iconSize, isSubTextPresent = false, }) => {
    const _prefixElement = (() => {
        if (!isValidElement(prefix))
            return undefined;
        return prefix;
    })();
    if (!_prefixElement)
        return null;
    const isPrefixElementAvatar = _prefixElement.type.displayName === "Avatar";
    const computedIconSize = iconSize !== null && iconSize !== void 0 ? iconSize : (isSubTextPresent ? "large" : "small");
    const shouldWrapIconWithBackground = computedIconSize === "large";
    const prefixElementClasses = cx("inline-flex", {
        "p-2 rounded-2 bg-surface-secondary-enabled": shouldWrapIconWithBackground,
    });
    const getPrefixElementSize = () => {
        if (isPrefixElementAvatar) {
            return computedIconSize === "large" ? "medium" : "xx-small";
        }
        return "xx-small";
    };
    const clonedPrefixElement = cloneElement(_prefixElement, {
        size: getPrefixElementSize(),
        disabled: isDisabled,
    });
    return (React.createElement("div", { className: "inline-flex" },
        React.createElement(ConditionalWrapper, { condition: !isPrefixElementAvatar, wrapper: (children) => (React.createElement("span", { className: prefixElementClasses }, children)) }, clonedPrefixElement)));
};
export const buildTestId = (testId = "menu-item", selectionType, isSubmenuTrigger, itemKey, isDisabled, parent) => {
    if (isDisabled)
        return;
    let appendText;
    if (itemKey === SELECT_ALL_KEY) {
        appendText = `${itemKey}-menu-item-${parent !== null && parent !== void 0 ? parent : ""}`;
    }
    else if (isSubmenuTrigger) {
        appendText = `submenu-trigger-${itemKey}`;
    }
    else {
        appendText = `${selectionType}-menu-item-${itemKey}`;
    }
    return getTestId({
        testId,
        appendText,
    });
};
/**
 * Renders the infinite scroll loader at the bottom of menu lists
 */
export const renderInfiniteScrollLoader = (infiniteScrollLoader) => {
    if (!infiniteScrollLoader)
        return;
    return React.createElement("div", { className: "flex justify-center py-2" }, infiniteScrollLoader);
};
export const renderNoResultLabel = (filteredItemsLength, isSearchEnabled, noResultLabel, noResultDescription, isStickySubmenu = true) => {
    if (filteredItemsLength !== 0 || !isSearchEnabled)
        return null;
    const noResultLabelWrapperClasses = cx("flex flex-col items-center justify-center gap-1 text-center", "py-3 px-4 h-40 text-secondary", isStickySubmenu ? "h-full" : "h-40");
    const shouldDisplayDescription = noResultDescription && noResultDescription.length > 0;
    return (React.createElement("div", { className: noResultLabelWrapperClasses },
        React.createElement(SearchOutlined, { className: "icon-secondary" }),
        React.createElement("div", { className: "text-label-l max-w-[320px]" }, noResultLabel),
        shouldDisplayDescription && (React.createElement("div", { className: "text-body max-w-[320px]" }, noResultDescription))));
};
//# sourceMappingURL=utils.js.map