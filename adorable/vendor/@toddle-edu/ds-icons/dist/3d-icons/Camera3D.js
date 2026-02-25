import * as React from "react";
function SvgCamera3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Camera3D_svg__filter0_d_2180_3993)" },
            React.createElement("path", { fill: "#fff", d: "M15 20a6 6 0 016-6h14a6 6 0 016 6v14a6 6 0 01-6 6H21a6 6 0 01-6-6V20z" }),
            React.createElement("circle", { cx: 28, cy: 27, r: 7, fill: "#77F" }),
            React.createElement("circle", { cx: 28, cy: 27, r: 4, fill: "#C3C3FF" }),
            React.createElement("circle", { cx: 25, cy: 24, r: 1, fill: "#fff" }),
            React.createElement("circle", { cx: 36, cy: 19, r: 1, fill: "#FF668F" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Camera3D_svg__filter0_d_2180_3993", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.462745 0 0 0 0 0.4 0 0 0 0 0.94902 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2180_3993" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2180_3993", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgCamera3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Camera3D.js.map