import * as React from "react";
function SvgProgressSummary3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#ProgressSummary3D_svg__filter0_d_2192_12)" },
            React.createElement("path", { fill: "#fff", d: "M40 38V20a4 4 0 00-4-4H20a4 4 0 00-4 4v18a4 4 0 004 4h16a4 4 0 004-4z" }),
            React.createElement("rect", { width: 9, height: 1, x: 35, y: 29, fill: "#8F8F8F", rx: 0.5, transform: "rotate(90 35 29)" }),
            React.createElement("rect", { width: 7, height: 1, x: 31, y: 31, fill: "#8F8F8F", rx: 0.5, transform: "rotate(90 31 31)" }),
            React.createElement("rect", { width: 5, height: 1, x: 27, y: 33, fill: "#8F8F8F", rx: 0.5, transform: "rotate(90 27 33)" }),
            React.createElement("rect", { width: 5, height: 1, x: 23, y: 33, fill: "#8F8F8F", rx: 0.5, transform: "rotate(90 23 33)" }),
            React.createElement("path", { fill: "#FA0", d: "M22 15a1 1 0 011-1h10a1 1 0 011 1v3H22v-3z" }),
            React.createElement("path", { stroke: "#FA0", strokeLinecap: "round", strokeLinejoin: "round", d: "M20 18h16" }),
            React.createElement("path", { stroke: "#00B993", strokeLinecap: "round", strokeLinejoin: "round", d: "M21 30l3-3 3 3 7-7" }),
            React.createElement("path", { stroke: "#00B993", strokeLinecap: "round", strokeLinejoin: "round", d: "M31 23h3v3" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "ProgressSummary3D_svg__filter0_d_2192_12", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.027451 0 0 0 0 0.658824 0 0 0 0 0.521569 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_12" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_12", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgProgressSummary3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=ProgressSummary3D.js.map