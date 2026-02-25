import * as React from "react";
function SvgGoals3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Goals3D_svg__filter0_d_2192_27)" },
            React.createElement("circle", { cx: 28, cy: 28, r: 14, fill: "#fff" }),
            React.createElement("circle", { cx: 28, cy: 28, r: 8.5, fill: "#fff", stroke: "#00C4DB" }),
            React.createElement("circle", { cx: 28, cy: 28, r: 3.5, stroke: "#00C4DB" }),
            React.createElement("path", { stroke: "#FF668F", strokeLinecap: "round", strokeLinejoin: "round", d: "M39 17L28 28" }),
            React.createElement("path", { stroke: "#FF668F", d: "M42 17h-3v-3" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Goals3D_svg__filter0_d_2192_27", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.054902 0 0 0 0 0.643137 0 0 0 0 0.709804 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_27" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_27", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgGoals3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Goals3D.js.map