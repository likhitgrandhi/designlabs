import React from "react";
import Select, { OptionsType, Props as SelectProps, OptionTypeBase } from "react-select";
import CreatableSelect, { CreatableProps } from "react-select/creatable";
import { SizeType, Extends, PrefixSizeType } from "../../Utils/commonTypes";
export interface OptionInterface extends OptionTypeBase {
    label: string;
    value: string;
    subtitle?: string;
    icon?: React.ReactElement;
    options?: Array<OptionInterface>;
    isDisabled?: boolean;
    customTestId?: string;
    disabledTooltip?: string | React.ReactElement;
    isArchived?: boolean;
    isDivider?: boolean;
    iconSize?: PrefixSizeType;
    labelSuffix?: React.ReactElement;
    hasNextDivider?: boolean;
}
declare type TagType = "filled" | "outlined";
declare type SelectDropdownSizeType = Extends<SizeType, "small" | "medium" | "large">;
export declare enum SelectDropdownVariant {
    OUTLINED = "outlined",
    PLAIN = "plain"
}
export interface SelectDropdownProps extends SelectProps, CreatableProps<OptionsType<OptionInterface>> {
    createText?: string;
    error?: string;
    hasMultilineOptions?: boolean;
    hideDropdownIndicator?: boolean;
    infiniteScrollLoader?: React.ReactElement;
    isCreatable?: boolean;
    isSelectAllEnabled?: boolean;
    lang?: string;
    loader?: React.ReactElement;
    name?: string;
    noOptionsText?: string;
    noOptionsDescription?: string;
    noOptionsVariant?: "default" | "inline";
    options: OptionsType<OptionInterface>;
    placeholder?: string;
    prefix?: React.ReactElement;
    showWarning?: boolean;
    showOverflowingTagsCount?: boolean;
    size?: SelectDropdownSizeType;
    testId?: string;
    tooltipPlacement?: string;
    useDynamicOverlayWidth?: boolean;
    tagType?: TagType;
    label?: string;
    shouldStopPropagation?: boolean;
    subText?: string;
    labelSuffix?: React.ReactElement;
    variant?: SelectDropdownVariant;
    labelPrefix?: React.ReactElement;
    titleSuffix?: React.ReactElement;
    allOptionPrefix?: React.ReactElement;
    allOptionLabel?: string;
    onCreateOption?: (inputValue: string) => void;
    onScrollEnd?: () => void;
    onSearchTextChange?: (searchText: string) => void;
}
export declare const SelectDropdownV2: React.ForwardRefExoticComponent<Pick<SelectDropdownProps, string | number> & React.RefAttributes<Select<OptionInterface, import("react-select/src/Select").default<OptionInterface>> | CreatableSelect<OptionInterface>>>;
export {};
