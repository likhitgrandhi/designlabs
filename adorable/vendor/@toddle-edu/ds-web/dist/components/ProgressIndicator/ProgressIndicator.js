import React from "react";
import { PreviewLoader } from "./PreviewLoader";
import { ProgressBar } from "./ProgressBar";
import { ProgressCircle, } from "./ProgressCircle";
export const ProgressIndicator = ({ variant = "progress-bar", progress = 0, status = "success", displayText = true, size, totalSteps = 0, progressType = "percentage", segmentedProgress = [], containerStyle = {}, showTooltipArrow = false, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuetext": ariaValueText, }) => {
    switch (variant) {
        case "progress-bar":
            return (React.createElement(ProgressBar, { progress: progress, status: status, segmentedProgress: segmentedProgress, containerStyle: containerStyle, showTooltipArrow: showTooltipArrow, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuetext": ariaValueText }));
        case "progress-circle":
            return (React.createElement(ProgressCircle, { progress: progress, size: size, displayText: displayText, totalSteps: totalSteps, type: progressType, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuetext": ariaValueText }));
        case "preview-loader":
            return (React.createElement(PreviewLoader, { progress: progress, size: size, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuetext": ariaValueText }));
        default:
            return null;
    }
};
//# sourceMappingURL=ProgressIndicator.js.map