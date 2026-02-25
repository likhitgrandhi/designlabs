import React from "react";
declare type RadioButtonSizes = "large" | "medium" | "small";
export interface RadioButtonV2Props extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
    defaultChecked?: boolean;
    testId?: string;
    shouldStopPropagation?: boolean;
    size?: RadioButtonSizes;
}
export declare function RadioButtonV2({ disabled, children, testId, onChange, shouldStopPropagation, size, "aria-labelledby": ariaLabelledBy, ...rest }: RadioButtonV2Props): JSX.Element;
export {};
