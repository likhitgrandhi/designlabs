import { RefObject } from "react";
import type { Key, RootMenuTriggerState, TreeState } from "react-stately";
import { SelectedKeysType } from "../commonHelpers/commonTypes";
export interface MenuContextValue {
    ref?: RefObject<HTMLDivElement | null>;
    menuTriggerRef: RefObject<Element | null>;
    state?: RootMenuTriggerState;
    submenuLevel?: number;
    submenuContainerRef?: RefObject<HTMLDivElement>;
    searchText?: string;
    isMatchingTextEnabled?: boolean;
    isStickySubmenu?: boolean;
    selectionType?: "checkbox" | "radio";
    flatSelectionMode?: boolean;
}
export declare const MenuContext: import("react").Context<MenuContextValue>;
export declare const useMenuContext: () => MenuContextValue;
export interface MenuStateContextValue<T> {
    state: TreeState<T>;
    popoverContainer: HTMLElement | null;
    menu: RefObject<HTMLDivElement | null>;
    submenu: RefObject<HTMLDivElement | null>;
    rootMenuTriggerState?: RootMenuTriggerState;
    selectedItemKeys?: SelectedKeysType | Key[];
    pinnedItemKeys?: Key[];
    activeSubmenuKey?: Key | null;
    setActiveSubmenuKey?: (key: Key | null, delay?: number) => void;
    expandedAccordionKeys?: Set<Key>;
    setExpandedAccordionKeys?: (keys: Set<Key>) => void;
    showSectionHeaderCheckbox?: boolean;
    flatSelectionMode?: boolean;
    onChange?: (selectedKeys: SelectedKeysType | Key[]) => void;
}
export declare const MenuStateContext: import("react").Context<MenuStateContextValue<unknown> | undefined>;
export declare const useMenuStateContext: () => MenuStateContextValue<unknown> | undefined;
export interface SubmenuTriggerContextValue {
    triggerRef?: RefObject<HTMLButtonElement | null>;
    "aria-expanded"?: boolean | "true" | "false";
    "aria-controls"?: string;
    "aria-haspopup"?: "dialog" | "menu";
    isOpen?: boolean;
    onHoverChange?: (isHovered: boolean) => void;
}
export declare const SubmenuTriggerContext: import("react").Context<SubmenuTriggerContextValue | undefined>;
export declare const useSubmenuTriggerContext: () => SubmenuTriggerContextValue | undefined;
