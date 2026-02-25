import React from "react";
import cx from "classnames";
import { colors } from "@toddle-edu/ds-theme";
import { Tooltip } from "../../../deprecated/Tooltip";
import { ConditionalWrapper } from "../../../Utils/commonHelpers";
const Indicator = ({ tooltip = "", progress = 0, color = colors.borderSuccess, showTooltipArrow, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-hidden": ariaHidden, isSegmentedProgressbar = false, }) => {
    const indicatorStyle = {
        width: `${progress}%`,
        backgroundColor: color,
    };
    const indicatorClass = cx("h-full segment");
    return (React.createElement(ConditionalWrapper, { condition: tooltip !== "", wrapper: (children) => (React.createElement(Tooltip, { tooltip: tooltip, showArrow: showTooltipArrow }, children)) },
        React.createElement("div", { className: indicatorClass, style: indicatorStyle, role: isSegmentedProgressbar ? "listitem" : "presentation", "aria-hidden": ariaHidden, "aria-labelledby": ariaLabelledBy }, isSegmentedProgressbar && ariaLabel && (React.createElement("span", { className: "sr-only" }, ariaLabel)))));
};
export const ProgressBar = ({ progress = 0, status = "success", segmentedProgress = [], containerStyle = {}, showTooltipArrow = false, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuetext": ariaValueText, }) => {
    const trackClass = cx("h-1 w-54 rounded-0.5 bg-surfaceDefault flex flex-row items-center progress-indicator");
    // segment logic
    const tempSegmentedOptions = [...segmentedProgress];
    const isSegmentedProgressbar = segmentedProgress.length > 0;
    if (tempSegmentedOptions.length === 0) {
        tempSegmentedOptions.push({
            color: status === "success" ? colors.borderSuccess : colors.borderCritical,
            progress: progress,
        });
    }
    const segmentedAriaProps = {
        role: "list",
        "aria-label": ariaLabel || "Multiple progress items",
        "aria-labelledby": ariaLabelledBy,
    };
    const nonSegmentedAriaProps = {
        role: "progressbar",
        "aria-label": ariaLabel,
        "aria-labelledby": ariaLabelledBy,
        "aria-valuenow": progress,
        "aria-valuetext": ariaValueText,
    };
    return (React.createElement("div", Object.assign({ "data-ds-version": "1.0", className: trackClass, style: containerStyle }, (isSegmentedProgressbar ? segmentedAriaProps : nonSegmentedAriaProps)), tempSegmentedOptions.map((segment) => (React.createElement(Indicator, { tooltip: segment.tooltip, progress: segment.progress, color: segment.color, key: segment.color + "" + segment.progress, showTooltipArrow: showTooltipArrow, "aria-label": segment["aria-label"], "aria-labelledby": segment["aria-labelledby"], "aria-hidden": segment["aria-hidden"], isSegmentedProgressbar: isSegmentedProgressbar })))));
};
//# sourceMappingURL=ProgressBar.js.map