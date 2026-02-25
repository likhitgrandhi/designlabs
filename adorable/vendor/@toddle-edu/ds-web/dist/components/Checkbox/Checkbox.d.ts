import React from "react";
import { ThemeType } from "../../Utils/commonTypes";
interface CheckboxColor {
    background?: string;
    hover?: string;
}
export interface CheckboxPropsV2 {
    onChange?: React.ChangeEventHandler<HTMLElement>;
    disabled?: boolean;
    size?: "small" | "medium" | "large";
    isIndeterminate?: boolean;
    style?: React.CSSProperties;
    className?: string;
    inputClassName?: string;
    labelClassName?: string;
    checkboxWrapperClassName?: string;
    isChecked?: boolean;
    children?: React.ReactNode;
    testId?: string;
    onClick?: React.MouseEventHandler<HTMLElement>;
    shouldStopPropagation?: boolean;
    color?: CheckboxColor;
    theme?: ThemeType;
    tabIndex?: number;
    required?: boolean;
    variant?: "default" | "subtle";
    ["aria-labelledby"]?: string;
    ["aria-label"]?: string;
    ["aria-describedby"]?: string;
    ["aria-hidden"]?: boolean;
}
export declare const CheckboxV2: React.ForwardRefExoticComponent<CheckboxPropsV2 & React.RefAttributes<HTMLInputElement>>;
export {};
