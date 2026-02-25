import * as React from "react";
function SvgBookSpiralGrade3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#BookSpiralGrade3D_svg__filter0_d_3646_6879)" },
            React.createElement("path", { fill: "#fff", d: "M16 18a4 4 0 014-4h16a4 4 0 014 4v20a4 4 0 01-4 4H20a4 4 0 01-4-4V18z" }),
            React.createElement("path", { stroke: "#525252", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 0.5, d: "M17.5 28h-3M17.5 20.5c0-.276-.672-.5-1.5-.5s-1.5.224-1.5.5.672.5 1.5.5M16 35c-.828 0-1.5.224-1.5.5s.672.5 1.5.5 1.5-.224 1.5-.5M16 31c-.828 0-1.5.224-1.5.5s.672.5 1.5.5 1.5-.224 1.5-.5M17.5 24.5c0-.276-.672-.5-1.5-.5s-1.5.224-1.5.5.672.5 1.5.5" }),
            React.createElement("rect", { width: 9, height: 1, x: 35, y: 27, fill: "#8F8F8F", rx: 0.5, transform: "rotate(90 35 27)" }),
            React.createElement("rect", { width: 7, height: 1, x: 31, y: 29, fill: "#8F8F8F", rx: 0.5, transform: "rotate(90 31 29)" }),
            React.createElement("rect", { width: 5, height: 1, x: 27, y: 31, fill: "#8F8F8F", rx: 0.5, transform: "rotate(90 27 31)" }),
            React.createElement("rect", { width: 5, height: 1, x: 23, y: 31, fill: "#8F8F8F", rx: 0.5, transform: "rotate(90 23 31)" }),
            React.createElement("path", { stroke: "#00B993", strokeLinecap: "round", strokeLinejoin: "round", d: "M22 27l3-3 3 3 7-7" }),
            React.createElement("path", { stroke: "#00B993", strokeLinecap: "round", strokeLinejoin: "round", d: "M32 20h3v3" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "BookSpiralGrade3D_svg__filter0_d_3646_6879", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.054902 0 0 0 0 0.643137 0 0 0 0 0.709804 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_3646_6879" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_3646_6879", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgBookSpiralGrade3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=BookSpiralGrade3D.js.map