import type { Node, Key } from "react-stately";
import type { ReactElement } from "react";
import type { AriaMenuProps } from "@react-aria/menu";
/**
 * Type representing selected keys in a menu system.
 * Maps parent keys to arrays of selected child keys.
 */
export declare type SelectedKeysType = Record<Key, Key[]>;
/**
 * Size variants for prefix icons in menu options
 */
export declare type PrefixSizeType = "small" | "large";
/**
 * Base interface for menu options.
 * This is the core interface that all menu-related option types should extend.
 */
export interface MenuOptionProps {
    /** Unique identifier for the menu option */
    key: Key;
    /** Display label for the option */
    label?: string;
    /** Additional descriptive text shown below the label */
    subText?: string;
    /** Icon or element shown before the label */
    prefix?: ReactElement;
    /** Size of the prefix icon */
    iconSize?: PrefixSizeType;
    /** Element shown after the label */
    labelSuffix?: ReactElement;
    /** Nested child options for grouped menus */
    options?: MenuOptionProps[];
    /** Whether this option is a visual divider */
    isDivider?: boolean;
    /** Whether this option is disabled */
    isDisabled?: boolean;
    /** Tooltip content shown when option is disabled */
    disabledTooltip?: ReactElement | string;
    /** Whether this option is archived */
    isArchived?: boolean;
    /** Parent key for hierarchical menu structures */
    parent?: Key;
    /** Whether this is a group header */
    isItemGroup?: boolean;
}
/**
 * Represents a collection of menu options.
 * - Generic type T extends MenuOptionProps for flexibility
 * - Extends Node and Iterable for compatibility with react-stately collections.
 * - Includes a keyMap for efficient lookup by key.
 */
export interface CollectionItem<T extends MenuOptionProps = MenuOptionProps> extends Iterable<Node<T>> {
    /** The root node of the collection */
    rootNode: Node<T>;
    /** Map of keys to nodes for quick access */
    keyMap: Map<string, Node<T>>;
}
export interface MenuProps<T extends MenuOptionProps = MenuOptionProps> extends AriaMenuProps<T> {
    isPinEnabled?: boolean;
    onChange?: (selectedKeys: SelectedKeysType | Key[]) => void;
    selectedItemKeys?: SelectedKeysType | Key[];
    onPinKeysChange?: (pinnedKeys: Key[]) => void;
    onSubMenuChange?: (key: Key) => void;
    pinnedKeys?: Key[];
    hasMultilineOptions?: boolean;
    isMatchingTextEnabled?: boolean;
    popoverContainer?: HTMLElement | null;
    showSectionHeaderCheckbox?: boolean;
    flatSelectionMode?: boolean;
    testId?: string;
}
