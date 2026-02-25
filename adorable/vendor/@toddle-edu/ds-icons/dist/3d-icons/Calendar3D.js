import * as React from "react";
function SvgCalendar3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Calendar3D_svg__filter0_d_2192_22)" },
            React.createElement("path", { fill: "#fff", d: "M41 37V19a4 4 0 00-4-4H19a4 4 0 00-4 4v18a4 4 0 004 4h18a4 4 0 004-4z" }),
            React.createElement("path", { fill: "#FA0", d: "M41 21v-2a4 4 0 00-4-4H19a4 4 0 00-4 4v2h26z" }),
            React.createElement("path", { stroke: "#707070", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 0.5, d: "M28 17v-3M35.5 17c.276 0 .5-.672.5-1.5s-.224-1.5-.5-1.5-.5.672-.5 1.5M21 15.5c0-.828-.224-1.5-.5-1.5s-.5.672-.5 1.5.224 1.5.5 1.5M25 15.5c0-.828-.224-1.5-.5-1.5s-.5.672-.5 1.5.224 1.5.5 1.5M31.5 17c.276 0 .5-.672.5-1.5s-.224-1.5-.5-1.5-.5.672-.5 1.5" }),
            React.createElement("circle", { cx: 22, cy: 31, r: 0.5, stroke: "#FA0" }),
            React.createElement("circle", { cx: 22, cy: 35, r: 0.5, stroke: "#FA0" }),
            React.createElement("circle", { cx: 28, cy: 31, r: 0.5, stroke: "#FA0" }),
            React.createElement("circle", { cx: 28, cy: 35, r: 0.5, stroke: "#FA0" }),
            React.createElement("circle", { cx: 34, cy: 31, r: 0.5, stroke: "#FA0" }),
            React.createElement("circle", { cx: 34, cy: 35, r: 0.5, stroke: "#FA0" }),
            React.createElement("circle", { cx: 34, cy: 27, r: 0.5, stroke: "#FA0" }),
            React.createElement("circle", { cx: 22, cy: 27, r: 0.5, stroke: "#FA0" }),
            React.createElement("circle", { cx: 28, cy: 27, r: 0.5, stroke: "#FA0" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Calendar3D_svg__filter0_d_2192_22", width: 72, height: 72, x: -12, y: -4, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 4 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.85 0 0 0 0 0.497098 0 0 0 0 0 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_22" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_22", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgCalendar3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Calendar3D.js.map