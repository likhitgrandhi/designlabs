import * as React from "react";
function SvgProjects3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Projects3D_svg__filter0_d_3886_1154)" },
            React.createElement("path", { fill: "#8EC80A", d: "M15 19a4 4 0 014-4h1.528a2 2 0 01.894.211l3.156 1.578a2 2 0 00.894.211H37a4 4 0 014 4v16a4 4 0 01-4 4H19a4 4 0 01-4-4V19z" }),
            React.createElement("path", { fill: "#fff", d: "M17 22a2 2 0 012-2h18a2 2 0 012 2v12a4 4 0 01-4 4H21a4 4 0 01-4-4V22z" }),
            React.createElement("path", { fill: "#ADD74C", d: "M16 27a2 2 0 012-2h20a2 2 0 012 2v10a3 3 0 01-3 3H19a3 3 0 01-3-3V27z" }),
            React.createElement("rect", { width: 8, height: 2, x: 24, y: 28, fill: "#8EC80A", rx: 1 })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Projects3D_svg__filter0_d_3886_1154", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.449524 0 0 0 0 0.64 0 0 0 0 0 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_3886_1154" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_3886_1154", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgProjects3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Projects3D.js.map