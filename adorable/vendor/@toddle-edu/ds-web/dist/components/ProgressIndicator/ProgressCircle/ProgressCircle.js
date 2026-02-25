import React from "react";
import { TickCircleFilled } from "@toddle-edu/ds-icons";
import cx from "classnames";
import { borderColors, global_colors, surfaceColors, textColors, } from "@toddle-edu/ds-theme";
const CircleSizeMap = {
    small: 48,
    medium: 72,
    large: 96,
};
const FontSizeMap = {
    small: "12px",
    medium: "14px",
    large: "16px",
};
const ColorMap = {
    progressStroke: borderColors.borderSuccess,
    circleFill: global_colors.transparent,
    circleStroke: surfaceColors.surfaceSubtleHover,
    sectorFill: "none",
    textFill: textColors.textSubtle,
    borderSuccess: "rgb(46, 170, 139,0.2)",
};
const animate = cx("animated-circle");
/**
 * Format the current progress to either percentage or fraction
 * @param progress progress in percentage
 * @param type can be either percentage or fraction
 * @param totalSteps total steps for the progress if type is fraction
 * @returns depending on type, it will return either percentage or fraction
 */
const formatText = (progress, type, totalSteps) => {
    if (type === "fraction") {
        const currentStep = Math.max(Math.ceil(totalSteps / (100 / progress)), Math.floor(totalSteps / (100 / progress)));
        return `${currentStep}/${totalSteps}`;
    }
    return progress + "%";
};
const clamp = (n, min, max) => {
    return Math.max(min, Math.min(max, n));
};
const getArc = (angle, radius, circleSize) => {
    const center = circleSize / 2;
    const x = center + radius * Math.cos(radians(angle));
    const y = center + radius * Math.sin(radians(angle));
    return `A  ${radius}  ${radius}  1 0 1  ${x}, ${y}`;
};
const radians = (degrees) => {
    return (degrees / 180) * Math.PI;
};
const generatePath = (degrees, radius, circleSize, circleStrokeWidth) => {
    const firstAngle = degrees > 180 ? 90 : degrees - 90;
    const secondAngle = -270 + degrees - 180;
    const firstArc = getArc(firstAngle, radius, circleSize);
    const secondArc = degrees > 180 ? getArc(secondAngle, radius, circleSize) : "";
    const center = circleSize / 2;
    const start = `M  ${center} ${circleStrokeWidth / 2}`;
    return `${start} ${firstArc} ${secondArc}`;
};
export const ProgressCircle = ({ progress = 0, size = "small", displayText = true, totalSteps = 0, type = "percentage", "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuetext": ariaValueText, }) => {
    const circleSize = CircleSizeMap[size];
    const center = circleSize / 2;
    const displayTick = progress == 100 && displayText ? true : false;
    const circleStrokeWidth = 4;
    const radius = center - circleStrokeWidth / 2;
    const strokeLineCap = progress ? "round" : "inherit";
    let degrees, text = "";
    const percent = clamp(progress, 0, 100);
    degrees = (percent / 100) * 360;
    degrees = clamp(degrees, 0, 359.9);
    text = formatText(percent, type, totalSteps);
    const pathDescription = generatePath(degrees, radius, circleSize, circleStrokeWidth);
    return (React.createElement("svg", { "data-ds-version": "1.0", height: circleSize, width: circleSize, role: "progressbar", "aria-valuenow": percent, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuetext": ariaValueText },
        React.createElement("circle", { cx: center, cy: center, r: radius, stroke: ColorMap["circleStroke"], strokeWidth: circleStrokeWidth, fill: ColorMap["circleFill"] }),
        React.createElement("path", { d: pathDescription, fill: ColorMap["sectorFill"], stroke: ColorMap["progressStroke"], strokeWidth: circleStrokeWidth, strokeLinecap: strokeLineCap }),
        displayText && !displayTick && (React.createElement("text", { x: center + circleStrokeWidth / 2, y: center + circleStrokeWidth, textAnchor: "middle", fontSize: FontSizeMap[size], fill: ColorMap["textFill"] }, text)),
        displayTick && (React.createElement("g", { className: animate },
            React.createElement("circle", { cx: center, cy: center, r: radius, fill: ColorMap["borderSuccess"] }))),
        size == "small" && displayTick && (React.createElement("g", { className: animate },
            React.createElement("svg", { height: "20px", width: "20px", viewBox: "-13.5 -13.5 20 20", style: { overflow: "visible" } },
                React.createElement(TickCircleFilled, { variant: "success" })))),
        size == "medium" && displayTick && (React.createElement("g", { className: animate },
            React.createElement("svg", { height: "24px", width: "24px", viewBox: "-23 -23 24 24", style: { overflow: "visible" } },
                React.createElement(TickCircleFilled, { variant: "success" })))),
        size == "large" && displayTick && (React.createElement("g", { className: animate },
            React.createElement("svg", { height: "32px", width: "32px", viewBox: "-30.5 -30.5 32 32", style: { overflow: "visible" } },
                React.createElement(TickCircleFilled, { variant: "success" }))))));
};
//# sourceMappingURL=ProgressCircle.js.map