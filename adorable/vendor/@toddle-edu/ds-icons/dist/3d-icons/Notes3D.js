import * as React from "react";
function SvgNotes3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Notes3D_svg__filter0_d_2180_3984)" },
            React.createElement("path", { fill: "#fff", d: "M40 38V19a4 4 0 00-4-4H20a4 4 0 00-4 4v19a4 4 0 004 4h16a4 4 0 004-4z" }),
            React.createElement("path", { fill: "#FA0", d: "M40 21v-2a4 4 0 00-4-4H20a4 4 0 00-4 4v2h24z" }),
            React.createElement("path", { fill: "#707070", d: "M36 17a.5.5 0 11-1 0 .5.5 0 011 0zM32 17a.5.5 0 11-1 0 .5.5 0 011 0zM25 17a.5.5 0 11-1 0 .5.5 0 011 0zM21 17a.5.5 0 11-1 0 .5.5 0 011 0zM28.5 17a.5.5 0 11-1 0 .5.5 0 011 0z" }),
            React.createElement("path", { stroke: "#707070", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 0.5, d: "M28 17v-3M35.5 17c.276 0 .5-.672.5-1.5s-.224-1.5-.5-1.5-.5.672-.5 1.5M21 15.5c0-.828-.224-1.5-.5-1.5s-.5.672-.5 1.5.224 1.5.5 1.5M25 15.5c0-.828-.224-1.5-.5-1.5s-.5.672-.5 1.5.224 1.5.5 1.5M31.5 17c.276 0 .5-.672.5-1.5s-.224-1.5-.5-1.5-.5.672-.5 1.5" }),
            React.createElement("path", { stroke: "#E6E6E6", strokeWidth: 0.5, d: "M16 25h24M16 29h24M16 33h24M16 37h24" }),
            React.createElement("path", { stroke: "#FA0", strokeLinejoin: "round", strokeWidth: 0.5, d: "M20 20v22" }),
            React.createElement("path", { stroke: "#707070", strokeLinecap: "round", strokeLinejoin: "round", strokeMiterlimit: 10, strokeWidth: 0.5, d: "M28 14v3" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Notes3D_svg__filter0_d_2180_3984", width: 72, height: 72, x: -12, y: -4, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 4 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.85 0 0 0 0 0.497098 0 0 0 0 0 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2180_3984" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2180_3984", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgNotes3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Notes3D.js.map