import * as React from "react";
function SvgVideo3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Video3D_svg__filter0_d_2180_3990)" },
            React.createElement("path", { stroke: "#FF668F", strokeLinecap: "round", strokeWidth: 2, d: "M17 17h8.343a4 4 0 012.829 1.172L33 23" }),
            React.createElement("path", { fill: "#FF668F", d: "M14 26a4 4 0 014-4h15a4 4 0 014 4v10a4 4 0 01-4 4H18a4 4 0 01-4-4V26zM41.146 24.854L38 28v6l3.146 3.146a.5.5 0 00.854-.353V25.207a.5.5 0 00-.854-.353z" }),
            React.createElement("path", { fill: "#F04F7B", d: "M39 27a1 1 0 10-2 0v8a1 1 0 102 0v-8z" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Video3D_svg__filter0_d_2180_3990", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.941176 0 0 0 0 0.356863 0 0 0 0 0.513726 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2180_3990" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2180_3990", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgVideo3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Video3D.js.map