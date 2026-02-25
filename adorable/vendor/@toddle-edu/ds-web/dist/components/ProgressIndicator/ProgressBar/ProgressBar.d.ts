import React from "react";
import { segmentedProgressItemType } from "../ProgressIndicator";
export declare type ProgressBarStatusType = "success" | "failed";
export interface ProgressBarProps {
    progress?: number;
    status?: ProgressBarStatusType;
    segmentedProgress?: segmentedProgressItemType[];
    containerStyle?: React.CSSProperties;
    showTooltipArrow?: boolean;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-valuetext"?: string;
}
export declare const ProgressBar: ({ progress, status, segmentedProgress, containerStyle, showTooltipArrow, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuetext": ariaValueText, }: ProgressBarProps) => JSX.Element;
