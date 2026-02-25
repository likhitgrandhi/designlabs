import React from "react";
export interface ToggleSwitchPropsV2 extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
    testId?: string;
    shouldStopPropagation?: boolean;
    size?: "medium" | "large";
}
export declare function ToggleSwitchV2({ disabled, testId, onChange, shouldStopPropagation, size, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, ...rest }: ToggleSwitchPropsV2): JSX.Element;
