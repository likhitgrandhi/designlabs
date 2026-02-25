import React from "react";
import { ProgressBarStatusType } from "./ProgressBar";
import { ProgressCircleSizeType, ProgressCircleType } from "./ProgressCircle";
export declare type ProgressIndicatorVariantType = "progress-bar" | "progress-circle" | "preview-loader";
export declare type segmentedProgressItemType = {
    tooltip?: string | React.ReactElement;
    progress: number;
    color: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-hidden"?: boolean;
};
interface ProgressBarProp {
    status?: ProgressBarStatusType;
    containerStyle?: React.CSSProperties;
    segmentedProgress?: segmentedProgressItemType[];
    showTooltipArrow?: boolean;
}
declare type ProgressIndicatorSizeProp = ProgressCircleSizeType | number;
interface ProgressCircleProp {
    displayText?: boolean;
    totalSteps?: number;
    progressType?: ProgressCircleType;
}
interface ProgressIndicatorCommonProps {
    variant?: ProgressIndicatorVariantType;
    progress?: number;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-valuetext"?: string;
}
export declare type ProgressIndicatorProps = ProgressIndicatorCommonProps & ProgressBarProp & ProgressCircleProp & {
    size?: ProgressIndicatorSizeProp;
};
export declare const ProgressIndicator: ({ variant, progress, status, displayText, size, totalSteps, progressType, segmentedProgress, containerStyle, showTooltipArrow, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuetext": ariaValueText, }: ProgressIndicatorProps) => JSX.Element | null;
export {};
