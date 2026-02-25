import * as React from "react";
function SvgBin3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Bin3D_svg__filter0_d_2192_42)" },
            React.createElement("path", { fill: "#fff", d: "M18 21h20l-1.515 16.33A4 4 0 0132.5 41H23.5a4 4 0 01-3.986-3.67L18 21z" }),
            React.createElement("path", { fill: "#fff", d: "M36.485 37.33L38 21H28v20h4.499a4 4 0 003.986-3.67z" }),
            React.createElement("path", { fill: "#fff", d: "M17 19.667c0-.369.448-.667 1-.667h20c.552 0 1 .299 1 .667v.666c0 .369-.448.667-1 .667H18c-.552 0-1-.299-1-.667v-.666z" }),
            React.createElement("rect", { width: 1, height: 10, x: 25, y: 26, fill: "#DA8FFF", rx: 0.5 }),
            React.createElement("path", { fill: "#DA8FFF", d: "M18 21h10v1H18v-1zM28 21h10v1H28v-1z" }),
            React.createElement("rect", { width: 1, height: 10, x: 30, y: 26, fill: "#DA8FFF", rx: 0.5 }),
            React.createElement("path", { fill: "#fff", d: "M22 18a3 3 0 013-3h6a3 3 0 013 3v1.75a1.25 1.25 0 11-2.5 0V19a2 2 0 00-2-2h-3a2 2 0 00-2 2v.75a1.25 1.25 0 11-2.5 0V18z" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Bin3D_svg__filter0_d_2192_42", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.7808 0 0 0 0 0.4224 0 0 0 0 0.96 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_42" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_42", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgBin3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Bin3D.js.map