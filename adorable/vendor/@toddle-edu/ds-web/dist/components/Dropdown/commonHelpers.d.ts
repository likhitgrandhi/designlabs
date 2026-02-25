import { PressedKeyType } from "../../Utils/commonTypes";
import { OptionInterfaceV2 } from "./DropdownMenu/DropdownMenu";
/**
 * Retained this function for potential future enhancements:
 * We may need to conditionally enable keyboard shortcuts for the entire DropdownMenu,
 * even when submenu items are present. To support this, we can introduce a new prop
 * (e.g., `allowShortcutsIfSubmenu`). When set to `true`, shortcuts will be available
 * across all menu items, excluding those with submenus; when `false`, shortcuts
 * will remain disabled for whole Menu, preserving the original behavior.
 */
export declare const getShortcutSupportStatus: (options?: OptionInterfaceV2[]) => string;
export declare const getShouldAddDefaultShortcutsStatus: (options?: OptionInterfaceV2[]) => "SKIP_DEFAULT_SHORTCUTS" | "ADD_DEFAULT_SHORTCUTS";
export declare const getOptionsWithDefaultShortcuts: (options: OptionInterfaceV2[]) => OptionInterfaceV2[];
declare type MatchedOption = {
    keyPath: string[];
    option: OptionInterfaceV2;
} | undefined;
/**
 * Why keypath is returned?
 * Web-app is consuming keyPath in some dropdowns, so we need to expose it
 */
export declare const findOptionByShortcut: (options: OptionInterfaceV2[], shortcut: PressedKeyType) => MatchedOption;
export {};
