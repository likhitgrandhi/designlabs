import React, { ReactElement } from "react";
import { ThemeType, PressedKeyType } from "../../Utils/commonTypes";
import { SideNavigationOptionInterface } from "./SideNavigation";
export declare type SideNavigationThemeType = "white" | "subtle" | "dark";
interface DividerProps {
    theme?: ThemeType;
}
interface SliderSubmenuProps {
    theme?: ThemeType;
    direction?: "left" | "right";
}
export declare const opacityAnimationClasses = "custom-opacity opacity-0";
export declare const areOptionsEmpty: (options: SideNavigationOptionInterface[], key: string) => boolean;
export declare const Divider: (props: DividerProps) => JSX.Element;
export declare const DividerV2: (props: DividerProps) => JSX.Element;
export declare const SiderSubmenuIcon: (props: SliderSubmenuProps) => JSX.Element;
export declare const Separator: () => JSX.Element;
export declare const getParentOptionKey: (key: string, keyedOptions: any, rootKey: string) => string;
export declare const renderAffixElement: (element: any, disabled: boolean, iconSize?: string) => any;
/**
 * Returns whether the active item is a descendant of the current option or not
 * @param activeItemKey string value of the active item key
 * @param optionsKeys array of string values that are keys of the children of the current option
 * @param options flattened object of all options
 * @returns whether the active item is a descendant of the current option
 */
export declare const findIfActiveItemIsChild: (activeItemKey: string, optionsKeys: string[], options: any) => boolean;
export declare function toggleCascadingMenuOnClick(parentRef: React.RefObject<HTMLDivElement>, clickTarget: EventTarget | null, setCascadingMenuState: (e: boolean) => void): void;
export declare const getShortcutSupportStatus: (options: SideNavigationOptionInterface[], footerOptions: SideNavigationOptionInterface[]) => "SHORTCUTS_NOT_SUPPORTED" | "SHORTCUTS_SUPPORTED";
export declare const getShouldAddDefaultShortcutsStatus: (options: SideNavigationOptionInterface[], footerOptions: SideNavigationOptionInterface[]) => "SKIP_DEFAULT_SHORTCUTS" | "ADD_DEFAULT_SHORTCUTS";
export declare const getOptionsWithDefaultShortcuts: (options: SideNavigationOptionInterface[], footerOptions: SideNavigationOptionInterface[]) => {
    options: SideNavigationOptionInterface[];
    footerOptions: SideNavigationOptionInterface[];
};
export declare const findOptionFromShortcut: (options: SideNavigationOptionInterface[], footerOptions: SideNavigationOptionInterface[], shortcut: PressedKeyType) => SideNavigationOptionInterface | undefined;
export declare const checkIfInsideCascadingMenu: (options: any, key: string) => boolean;
export declare const addCascadingMenuFieldToRootOption: (options: SideNavigationOptionInterface[]) => SideNavigationOptionInterface[];
/**
 * if the matching text is enabled, it returns the original text with highlighted matching part
 * otherwise, it returns the original text
 * @param isMatchingTextEnabled whether to highlight the matching text or not
 * @param text the original text to be displayed
 * @param token the text-part to be highlighted
 * @returns original text or the text with highlighted matching part
 */
export declare const getTextWithMatchingText: (isMatchingTextEnabled: boolean, text: string | ReactElement | undefined, token: string, size?: "small" | "medium" | "large") => string | JSX.Element | undefined;
/**
 * Determines if an accordion should be expanded based on whether the selected item is inside it
 * @param accordionKey the key of the accordion option
 * @param selectedOptionKey the key of the currently selected option
 * @param options the flattened object of all options
 * @returns true if the accordion should be expanded, false otherwise
 */
export declare const shouldExpandAccordion: (accordionKey?: string | undefined, selectedOptionKey?: string | undefined, options?: Record<string, SideNavigationOptionInterface> | undefined) => boolean;
export {};
