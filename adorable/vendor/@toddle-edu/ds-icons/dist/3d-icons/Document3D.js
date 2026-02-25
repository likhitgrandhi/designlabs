import * as React from "react";
function SvgDocument3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Document3D_svg__filter0_d_2192_30)" },
            React.createElement("path", { fill: "#fff", d: "M16 18a4 4 0 014-4h16a4 4 0 014 4v20a4 4 0 01-4 4H20a4 4 0 01-4-4V18z" }),
            React.createElement("rect", { width: 12, height: 1, x: 22, y: 21, fill: "#8F8F8F", rx: 0.5 }),
            React.createElement("rect", { width: 12, height: 1, x: 22, y: 25, fill: "#8F8F8F", rx: 0.5 }),
            React.createElement("rect", { width: 12, height: 1, x: 22, y: 29, fill: "#8F8F8F", rx: 0.5 }),
            React.createElement("rect", { width: 12, height: 1, x: 22, y: 33, fill: "#8F8F8F", rx: 0.5 })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Document3D_svg__filter0_d_2192_30", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.462745 0 0 0 0 0.4 0 0 0 0 0.94902 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_30" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_30", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgDocument3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Document3D.js.map