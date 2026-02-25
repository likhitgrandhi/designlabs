import * as React from "react";
function SvgStudent3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Student3D_svg__filter0_d_2192_40)" },
            React.createElement("path", { stroke: "#00C4DB", strokeWidth: 2, d: "M24 20a4 4 0 014-4v0a4 4 0 014 4v0h-8v0z" }),
            React.createElement("path", { fill: "#2ADDF1", d: "M18 27c0-5.523 4.477-10 10-10s10 4.477 10 10v12a2 2 0 01-2 2H20a2 2 0 01-2-2V27z" }),
            React.createElement("path", { fill: "#fff", d: "M20 32a8 8 0 1116 0v9H20v-9z" }),
            React.createElement("rect", { width: 10, height: 1, fill: "#00C4DB", rx: 0.5, transform: "matrix(-1 0 0 1 33 32)" }),
            React.createElement("path", { fill: "#00C4DB", d: "M25 33a.5.5 0 00-1 0v1.5a.5.5 0 001 0V33z" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Student3D_svg__filter0_d_2192_40", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.054902 0 0 0 0 0.643137 0 0 0 0 0.709804 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_40" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_40", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgStudent3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Student3D.js.map