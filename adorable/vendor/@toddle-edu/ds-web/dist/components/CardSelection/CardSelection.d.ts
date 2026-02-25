import React from "react";
import { OptionInterface } from "../../deprecated/Dropdown";
declare type CardSelectionType = "checkbox" | "radio";
declare type CardSelectionModeType = "view" | "edit";
export interface CardSelectionProps {
    value: string | number;
    showSelection?: boolean;
    type?: CardSelectionType;
    mode?: CardSelectionModeType;
    disabled?: boolean;
    title?: string;
    subtitle?: string;
    shouldTruncate?: boolean;
    prefixIcon?: React.ReactElement;
    suffixIcon?: React.ReactElement;
    image?: React.ReactElement;
    selectedValues?: Array<string | number>;
    testId?: string;
    onCardSelectionClick?: Function;
    onCardSelectionTitleInputBlur?: Function;
    containerStyle?: React.CSSProperties;
    dropdownOptions?: Array<OptionInterface>;
    onDropdownItemClick?: Function;
    style?: React.CSSProperties;
    suffixElement?: React.ReactNode;
    radioGroupName?: string;
}
export declare const CardSelectionV2: (props: CardSelectionProps) => JSX.Element;
export {};
