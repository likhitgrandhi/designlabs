import React, { CSSProperties } from "react";
declare type Size = "small" | "medium" | "large";
export declare type TextInputVariant = "plain" | "outlined";
export interface TextInputPropsV2 extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
    size?: Size;
    variant?: TextInputVariant;
    inputSize?: number;
    label?: string;
    labelSuffix?: React.ReactElement;
    labelPrefix?: React.ReactElement;
    titleSuffix?: React.ReactElement;
    type?: "text" | "password" | "number";
    leadingIcon?: React.ReactElement;
    trailingIcon?: React.ReactElement;
    disabled?: boolean;
    error?: string;
    onTrailingIconClick?: (event: React.MouseEvent | React.KeyboardEvent) => void;
    onLeadingIconClick?: React.MouseEventHandler;
    subText?: string;
    testId?: string;
    style?: CSSProperties;
    trailingIconAriaLabel?: string;
}
export declare const TextInputV2: React.ForwardRefExoticComponent<TextInputPropsV2 & React.RefAttributes<HTMLInputElement>>;
export {};
