import * as React from "react";
function SvgProgressReport3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#ProgressReport3D_svg__filter0_d_2192_21)" },
            React.createElement("path", { fill: "#fff", d: "M16 18a4 4 0 014-4h16a4 4 0 014 4v20a4 4 0 01-4 4H20a4 4 0 01-4-4V18z" }),
            React.createElement("rect", { width: 8, height: 1, x: 26, y: 32, fill: "#ADADAD", rx: 0.5 }),
            React.createElement("rect", { width: 8, height: 1, x: 26, y: 35, fill: "#ADADAD", rx: 0.5 }),
            React.createElement("rect", { width: 10, height: 10, x: 25, y: 19, fill: "#E3F1C3", rx: 5 }),
            React.createElement("mask", { id: "ProgressReport3D_svg__a", style: {
                    maskType: "alpha",
                }, width: 10, height: 10, x: 25, y: 19, maskUnits: "userSpaceOnUse" },
                React.createElement("path", { fill: "#E3E3FC", d: "M30 29a5 5 0 100-10 5 5 0 000 10z" })),
            React.createElement("g", { fill: "#8EC80A", mask: "url(#ProgressReport3D_svg__a)" },
                React.createElement("path", { d: "M30 24.938a1.875 1.875 0 100-3.75 1.875 1.875 0 000 3.75z" }),
                React.createElement("rect", { width: 7.5, height: 7.5, x: 26.25, y: 25.563, rx: 3.125 })),
            React.createElement("path", { fill: "#8EC80A", d: "M16 18a4 4 0 014-4v28a4 4 0 01-4-4V18z" }),
            React.createElement("path", { fill: "#8EC80A", fillRule: "evenodd", d: "M20 42V14h1v28h-1z", clipRule: "evenodd" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "ProgressReport3D_svg__filter0_d_2192_21", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.449524 0 0 0 0 0.64 0 0 0 0 0 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_21" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_21", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgProgressReport3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=ProgressReport3D.js.map