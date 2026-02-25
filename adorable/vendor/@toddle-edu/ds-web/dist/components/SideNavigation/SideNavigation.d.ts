import React from "react";
import { SideNavigationThemeType } from "./commonHelpers";
import { ShortcutPropType } from "../../Utils/commonTypes";
export declare type SideNavigationV2ThemeType = "subtle" | "light";
export declare type ScrollPosition = {
    left: number;
    top: number;
};
export declare type StackElement = {
    key: string;
    scrollPosition: ScrollPosition;
};
export interface SliderSubmenuOptionInterface {
    subtext?: string;
    prefix?: React.ReactElement | null;
}
export interface SideNavigationOptionInterface {
    key: string;
    title?: string | React.ReactElement;
    subtext?: string;
    isDivider?: boolean;
    listType?: "plain" | "accordion" | "slider-header";
    prefix?: React.ReactElement;
    suffix?: React.ReactElement;
    isDisabled?: boolean;
    isSliderSubmenu?: boolean;
    isCascadingMenu?: boolean;
    showSearchInputInCascadingMenu?: boolean;
    cascadingMenuSearchPlaceholder?: string;
    tier?: 1 | 2 | 3;
    parent?: string;
    children?: string[];
    isArchived?: boolean;
    hasCheckbox?: boolean;
    isExpanded?: boolean;
    onSearchTextChange?: (value: string) => void;
    shortcut?: ShortcutPropType;
    sliderSubmenu?: SliderSubmenuOptionInterface;
    iconSize?: string;
    role?: string;
}
export interface CheckboxProps {
    key: string;
    isChecked: boolean;
    isIndeterminate: boolean;
}
export interface SideNavigationProps {
    bottomElement?: React.ReactElement;
    theme?: SideNavigationThemeType;
    title?: string;
    options?: SideNavigationOptionInterface[];
    onClick?: (key: string) => void;
    selectedOptionKey?: string;
    children?: React.ReactElement;
    containerStyle?: React.CSSProperties;
    onBackClick?: (key: string) => void;
    isResizable?: boolean;
    isCollapsible?: boolean;
    rootKey?: string;
    showSuffixOnHover?: boolean;
    testId?: string;
    showCheckboxesForAll?: boolean;
    onCheckboxClick?: (key: string) => void;
    checkboxesState?: CheckboxProps[];
    padding?: string;
    footerOptions?: SideNavigationOptionInterface[];
    triggerCascadingMenuOnClick?: boolean;
    onScrollEnd?: () => void;
    infiniteScrollLoader?: React.ReactElement;
}
export declare type HeaderProps = {
    activeCascadingMenuOptionKey?: string;
    triggerCascadingMenuOnClick?: boolean;
    cascadingMenuOptions?: SideNavigationOptionInterface[];
    cascadingMenuSearchPlaceholder?: string;
    checkboxesState?: CheckboxProps[];
    heading?: string;
    subtext?: string;
    hasCheckbox?: boolean;
    hasSearch?: boolean;
    isCascadingMenu?: boolean;
    isCollapsible?: boolean;
    key?: string;
    loader?: React.ReactElement;
    noResultLabel?: string;
    prefix?: React.ReactElement;
    searchPlaceholder?: string;
    showCascadingMenuSearchInput?: boolean;
    hasSeparator?: boolean;
    searchText?: string;
    suffix?: React.ReactElement;
    hasSliderHeader?: boolean;
    theme?: SideNavigationV2ThemeType;
    onCascadingOptionClick?: (key: string) => void;
    onCascadingMenuSearchTextChange?: (value: string) => void;
    onCheckboxClick?: (key: string) => void;
    onSearchTextChange?: (value: string) => void;
    cascadingMenuWidth?: string;
    testId?: string;
};
export interface SideNavigationV2Props extends Omit<SideNavigationProps, "theme"> {
    header?: HeaderProps;
    footerRootkey?: string;
    theme?: SideNavigationV2ThemeType;
    areShortcutsEnabled?: boolean;
    isMatchingTextEnabled?: boolean;
    noResultDescription?: string;
    noResultLabel?: string;
    onAccordionClick?: (key: string) => void;
    onExpandedChange?: (isExpanded: boolean) => void;
    scrollContainerRef?: React.RefObject<HTMLDivElement>;
    hideRightBorder?: boolean;
    hasStickyHeaders?: boolean;
}
export interface OptionComponentProps {
    option: SideNavigationOptionInterface;
    onClick?: (key: string) => void;
    selectedOptionKey?: string;
    isParentDisabled?: boolean;
    isParentExpanded?: boolean;
    isCascadingOption?: boolean;
    parentHasCheckbox?: boolean;
    isInSliderSubmenu?: boolean;
    options?: any;
    rootKey: string;
    testId?: string;
    hasStickyHeaders?: boolean;
    focusedOptionRef?: React.RefObject<HTMLDivElement[]>;
    cascadingOptionsContainerRef?: React.RefObject<HTMLDivElement>;
    setFocusedOptionIndex?: React.Dispatch<React.SetStateAction<number>>;
}
export declare const CascadingMenu: ({ rootChildren, isCascadingMenuOpen, loader, noResultLabel, showSearchInput, searchInputPlaceholder, options, positionOffset, rootKey, selectedOptionKey, style, setIsCascadingMenuOpen, triggerContainerRef, onClick, onSearchTextChange, cascadingMenuWidth, testId, }: {
    rootChildren: string[];
    isCascadingMenuOpen: boolean;
    loader?: React.ReactElement<any, string | React.JSXElementConstructor<any>> | null | undefined;
    noResultLabel?: string | undefined;
    showSearchInput: boolean;
    searchInputPlaceholder: string;
    options: any;
    positionOffset?: [number, number] | undefined;
    rootKey: string;
    selectedOptionKey: string | undefined;
    style?: React.CSSProperties | undefined;
    setIsCascadingMenuOpen: any;
    triggerContainerRef: React.RefObject<any>;
    onClick: any;
    onSearchTextChange: (value: string) => void;
    cascadingMenuWidth?: string | undefined;
    testId?: string | undefined;
}) => JSX.Element;
export declare const SideNavigationHeader: ({ activeCascadingMenuOptionKey, cascadingMenuOptions, cascadingMenuSearchPlaceholder, checkboxesState, heading, subtext, hasCheckbox, hasSearch, isCascadingMenu, isCollapsible, key, loader, noResultLabel, prefix, theme, searchText, searchPlaceholder, showCascadingMenuSearchInput, hasSeparator, suffix, triggerCascadingMenuOnClick, onCascadingOptionClick, onCascadingMenuSearchTextChange, onCheckboxClick, onSearchTextChange, hasSliderHeader, cascadingMenuWidth, testId, }: HeaderProps) => JSX.Element | null;
export declare const SideNavigationV2: React.ForwardRefExoticComponent<SideNavigationV2Props & React.RefAttributes<HTMLDivElement>>;
