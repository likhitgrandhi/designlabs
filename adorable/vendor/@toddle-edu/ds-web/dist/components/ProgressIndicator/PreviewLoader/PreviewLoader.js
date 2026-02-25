import React from "react";
import { global_colors, surfaceColors } from "@toddle-edu/ds-theme";
const ColorMap = {
    progressStroke: surfaceColors.surfaceWhite,
    circleFill: global_colors.transparent,
    circleStroke: surfaceColors.surfaceWhite,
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
    let start = `M ${center} ${center}  L ${center} ${circleStrokeWidth / 2}`;
    let end = "z";
    return `${start} ${firstArc} ${secondArc} ${end}`;
};
export const PreviewLoader = ({ progress = 0, size = 24, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuetext": ariaValueText, }) => {
    const circleSize = size;
    const center = circleSize / 2;
    const circleStrokeWidth = 2;
    const radius = center - circleStrokeWidth / 2;
    let degrees;
    const percent = clamp(progress, 0, 100);
    degrees = (percent / 100) * 360;
    degrees = clamp(degrees, 0, 359.9);
    const pathDescription = generatePath(degrees, radius, circleSize, circleStrokeWidth);
    return (React.createElement("svg", { "data-ds-version": "1.0", height: circleSize, width: circleSize, role: "progressbar", "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuenow": percent, "aria-valuetext": ariaValueText },
        React.createElement("circle", { cx: center, cy: center, r: radius, stroke: ColorMap["circleStroke"], strokeWidth: circleStrokeWidth, fill: ColorMap["circleFill"] }),
        React.createElement("path", { d: pathDescription, fill: ColorMap["progressStroke"] })));
};
//# sourceMappingURL=PreviewLoader.js.map