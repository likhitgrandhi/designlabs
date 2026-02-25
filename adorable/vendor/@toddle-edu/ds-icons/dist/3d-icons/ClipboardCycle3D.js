import * as React from "react";
function SvgClipboardCycle3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#ClipboardCycle3D_svg__filter0_d_2192_31)" },
            React.createElement("path", { fill: "#fff", d: "M40 38V20a4 4 0 00-4-4H20a4 4 0 00-4 4v18a4 4 0 004 4h16a4 4 0 004-4z" }),
            React.createElement("circle", { cx: 28, cy: 30, r: 6, stroke: "#8F8F8F", strokeDasharray: "2 4", strokeLinecap: "round", strokeLinejoin: "round" }),
            React.createElement("path", { fill: "#8F8F8F", stroke: "#8F8F8F", strokeLinecap: "round", strokeLinejoin: "round", d: "M33 23.5l-3 3h3v-3z" }),
            React.createElement("circle", { cx: 23.5, cy: 34.5, r: 1.5, fill: "#fff", stroke: "#8F8F8F" }),
            React.createElement("path", { fill: "#FA0", d: "M22 15a1 1 0 011-1h10a1 1 0 011 1v3H22v-3z" }),
            React.createElement("path", { stroke: "#FA0", strokeLinecap: "round", strokeLinejoin: "round", d: "M20 18h16" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "ClipboardCycle3D_svg__filter0_d_2192_31", width: 72, height: 72, x: -12, y: -4, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 4 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.85 0 0 0 0 0.497098 0 0 0 0 0 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_31" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_31", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgClipboardCycle3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=ClipboardCycle3D.js.map