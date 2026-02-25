/// <reference types="react" />
export declare type ProgressCircleSizeType = "small" | "medium" | "large";
export declare type ProgressCircleType = "percentage" | "fraction";
export declare type ProgressCircleSizeMapType = Record<ProgressCircleSizeType, number>;
export declare type ProgressCircleFontSizeMapType = Record<ProgressCircleSizeType, string>;
export interface ProgressCircleProps {
    displayText?: boolean;
    progress?: number;
    totalSteps?: number;
    type?: ProgressCircleType;
    size?: ProgressCircleSizeType;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-valuetext"?: string;
}
export declare const ProgressCircle: ({ progress, size, displayText, totalSteps, type, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuetext": ariaValueText, }: ProgressCircleProps) => JSX.Element;
