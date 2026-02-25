import React from "react";
import Select, { OptionsType, Props as SelectProps, OptionTypeBase } from "react-select";
import CreatableSelect, { CreatableProps } from "react-select/creatable";
import { SizeType, Extends, WithDsVersionProp } from "../../Utils/commonTypes";
import { SelectDropdownPropsV2 } from "../../components/SelectDropdown";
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
    hasNextDivider?: boolean;
}
declare type SelectDropdownSizeType = Extends<SizeType, "small" | "medium" | "large" | "x-large">;
export interface SelectDropdownProps extends SelectProps, CreatableProps<OptionsType<OptionInterface>> {
    name?: string;
    size?: SelectDropdownSizeType;
    isCreatable?: boolean;
    createText?: string;
    onCreateOption?: (inputValue: string) => void;
    options: OptionsType<OptionInterface>;
    placeholder?: string;
    noOptionsText?: string;
    error?: string;
    hasMultilineOptions?: boolean;
    testId?: string;
    isSelectAllEnabled?: boolean;
    hideDropdownIndicator?: boolean;
    showWarning?: boolean;
    showOverflowingTagsCount?: boolean;
    showCheckbox?: boolean;
    lang?: string;
    loader?: React.ReactElement;
    useDynamicOverlayWidth?: boolean;
    prefix?: React.ReactElement;
    tooltipPlacement?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
}
export interface LegacySelectDropdownProps extends SelectDropdownProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the SelectDropdownV2 component instead.
     */
    _legacy_size?: SelectDropdownSizeType;
}
declare const SelectDropdownSelector: React.ForwardRefExoticComponent<Pick<(SelectDropdownPropsV2 | SelectDropdownProps | LegacySelectDropdownProps) & WithDsVersionProp, string | number> & React.RefAttributes<Select<OptionInterface, import("react-select/src/Select").default<OptionInterface>> | CreatableSelect<OptionInterface>>>;
export { SelectDropdownSelector as SelectDropdown };
