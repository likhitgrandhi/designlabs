import type { Key } from "react-stately";
import React, { ReactElement } from "react";
import type { FilterMenuOptionProps } from "../../Filters/types";
import { SelectedKeysType, CollectionItem, MenuProps } from "./commonTypes";
import type { PrefixSizeType } from "../../../Utils/commonTypes";
export declare const SELECT_ALL_KEY = "select-all";
export declare const SELECT_ALL_DIVIDER_KEY = "select-all-divider";
/**
 * Finds the grandparent key for grouped children by traversing the collection.
 */
export declare const findRootParentKey: (collection: CollectionItem<FilterMenuOptionProps>, parentKey: Key) => Key;
export declare const getSectionSelectionType: (collection: CollectionItem<FilterMenuOptionProps>, parentKey?: Key | undefined) => "checkbox" | "radio";
export declare const getCheckboxState: (collection: CollectionItem<FilterMenuOptionProps>, parent: Key | undefined, selectedItemKeys: SelectedKeysType | Key[], itemKey: Key, flatSelectionMode?: boolean) => {
    isItemSelected: boolean;
    isIndeterminate: boolean;
    isSelected?: undefined;
} | {
    isSelected: boolean;
    isIndeterminate: boolean;
    isItemSelected?: undefined;
};
/**
 * Determines if a section is the last section in the collection.
 */
export declare const getIsLastSection: (collection: CollectionItem, sectionKey: Key) => boolean;
/**
 * Returns the count of selected keys for a given item key.
 * Only shows badges for root-level items (submenuLevel = 0) that have nested submenus.
 * Note: Badge count is only relevant for hierarchical selection mode (FilterMenu).
 */
export declare const getBadgeCount: (currentSelectedKeys?: SelectedKeysType | Key[] | undefined, itemKey?: Key | undefined, submenuLevel?: number) => number | undefined;
/**
 * Manages individual item selection with support for radio/checkbox modes.
 * Supports both flat and hierarchical selection modes.
 * React-aria's useMenuItem hook handles basic selection, but we need custom
 * logic for our grouped selection model where items are organized by parent keys.
 * Also handles radio button behavior where only one item can be selected per group.
 * For section-level radio, only items within that section are affected.
 */
export declare const handleItemSelection: (options: {
    collection: CollectionItem<FilterMenuOptionProps>;
    itemKey: Key;
    parent: Key | undefined;
    selectionType: string;
    isItemSelected: boolean;
    selectedItemKeys: SelectedKeysType | Key[];
    onChange: ((selectedKeys: SelectedKeysType | Key[]) => void) | undefined;
    flatSelectionMode?: boolean | undefined;
}) => void;
/**
 * Gets all selectable (non-disabled) child keys for a section
 * Used for section header checkbox functionality
 */
export declare const getSectionSelectableChildKeys: (collection: CollectionItem<FilterMenuOptionProps>, sectionKey: Key) => Key[];
/**
 * Gets the checkbox state for a section header
 * Returns whether all children are selected and if in indeterminate state
 * Supports both flat and hierarchical selection modes
 */
export declare const getSectionHeaderCheckboxState: (collection: CollectionItem<FilterMenuOptionProps>, sectionKey: Key, selectedItemKeys: SelectedKeysType | Key[], flatSelectionMode?: boolean) => {
    isSelected: boolean;
    isIndeterminate: boolean;
};
/**
 * Handles section header checkbox selection
 * Selects all children if none/some are selected, deselects all if all are selected
 * Supports both flat and hierarchical selection modes
 */
export declare const handleSectionHeaderSelection: (collection: CollectionItem<FilterMenuOptionProps>, sectionKey: Key, selectedItemKeys: SelectedKeysType | Key[], onChange: (selectedKeys: SelectedKeysType | Key[]) => void, flatSelectionMode?: boolean) => void;
/**
 * Main processing function that prepares menu items for react-aria's TreeState.
 * React-aria requires items to have consistent props and structure. This function
 * ensures all items receive necessary props to create the final collection that TreeState can manage.
 * It processes each item individually and adds required props for selection, pinning, and other features.
 * For grouped items with nested options, recursively processes child items as well.
 */
export declare const processMenuItems: (items: FilterMenuOptionProps[], props: MenuProps<FilterMenuOptionProps>) => {
    isPinEnabled: boolean | undefined;
    hasMultilineOptions: boolean | undefined;
    onChange: ((selectedKeys: SelectedKeysType | Key[]) => void) | undefined;
    onPinKeysChange: ((pinnedKeys: Key[]) => void) | undefined;
    selectedItemKeys: SelectedKeysType | Key[] | undefined;
    onSubMenuChange: ((key: Key) => void) | undefined;
    testId: string | undefined;
    selectionType?: "checkbox" | "radio" | undefined;
    allOptionsPrefix?: React.ReactElement<any, string | React.JSXElementConstructor<any>> | undefined;
    allOptionsLabel?: string | undefined;
    isSearchedItem?: boolean | undefined;
    options?: FilterMenuOptionProps[] | undefined;
    key: Key;
    label?: string | undefined;
    subText?: string | undefined;
    prefix?: React.ReactElement<any, string | React.JSXElementConstructor<any>> | undefined;
    iconSize?: import("./commonTypes").PrefixSizeType | undefined;
    labelSuffix?: React.ReactElement<any, string | React.JSXElementConstructor<any>> | undefined;
    isDivider?: boolean | undefined;
    isDisabled?: boolean | undefined;
    disabledTooltip?: string | React.ReactElement<any, string | React.JSXElementConstructor<any>> | undefined;
    isArchived?: boolean | undefined;
    parent?: Key | undefined;
    isItemGroup?: boolean | undefined;
}[];
/**
 * Checks if any item or its nested options has selectionType: "radio"
 */
export declare const hasRadioSelectionType: (items: FilterMenuOptionProps[]) => boolean;
export declare function areAllPrefixElementsAbsent(items: FilterMenuOptionProps[]): boolean;
/**
 * Checks if any child node in a section has a prefix element.
 * Used to determine checkbox positioning in section headers.
 */
export declare function hasSectionChildrenPrefix(collection: CollectionItem<FilterMenuOptionProps>, sectionKey: Key): boolean;
export declare const getTabIndex: (isDisabled: boolean) => 0 | undefined;
/**
 * Renders the appropriate selection control (checkbox/radio) for menu items.
 */
export declare const renderSelectionItem: (props: {
    selectionType: "radio" | "checkbox";
    isDisabled: boolean;
    isItemSelected: boolean;
    isIndeterminate?: boolean;
}) => JSX.Element | null;
/**
 * Sets up infinite scroll behavior for the submenu
 */
export declare const useScrollEndDetection: (scrollContainerRef: React.RefObject<HTMLDivElement>, onScrollEnd: ((activeSubmenuKey?: Key | undefined) => void) | undefined, activeSubmenuKey?: Key | null | undefined) => void;
/**
 * Checks the next non-divider, non-section-header item to determine the prefix size
 * If the next item is a section, checks its first child's prefix
 */
export declare const checkNextItemPrefixSize: (items: FilterMenuOptionProps[]) => PrefixSizeType;
/**
 * Creates the "Select All" option configuration
 */
export declare const getSelectAllOption: (targetKey: Key | undefined, allOptionsLabel: string, allOptionsPrefix: ReactElement | undefined, items: FilterMenuOptionProps[]) => FilterMenuOptionProps;
/**
 * Creates the default avatar prefix for the "Select All" option
 * Returns undefined if items already have prefix elements to maintain consistency
 * Calculates the appropriate size based on the next item's prefix size
 */
export declare const getSelectAllPrefix: (items: FilterMenuOptionProps[], parentOptionPrefix?: React.ReactElement<any, string | React.JSXElementConstructor<any>> | undefined) => JSX.Element | undefined;
export declare const RenderPrefixElement: ({ prefix, isDisabled, iconSize, isSubTextPresent, }: {
    prefix?: React.ReactElement<any, string | React.JSXElementConstructor<any>> | undefined;
    isDisabled?: boolean | undefined;
    iconSize?: PrefixSizeType | undefined;
    isSubTextPresent?: boolean | undefined;
}) => JSX.Element | null;
export declare const buildTestId: (testId: string | undefined, selectionType: string, isSubmenuTrigger: boolean, itemKey: Key, isDisabled: boolean, parent?: Key | undefined) => string | undefined;
/**
 * Renders the infinite scroll loader at the bottom of menu lists
 */
export declare const renderInfiniteScrollLoader: (infiniteScrollLoader?: React.ReactElement<any, string | React.JSXElementConstructor<any>> | undefined) => JSX.Element | undefined;
export declare const renderNoResultLabel: (filteredItemsLength: number, isSearchEnabled?: boolean | undefined, noResultLabel?: string | undefined, noResultDescription?: string | undefined, isStickySubmenu?: boolean) => JSX.Element | null;
