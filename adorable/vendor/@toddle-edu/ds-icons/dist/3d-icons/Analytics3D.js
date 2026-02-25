import * as React from "react";
function SvgAnalytics3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Analytics3D_svg__filter0_d_2422_397)" },
            React.createElement("path", { fill: "#fff", d: "M42 20v16a4 4 0 01-4 4H18a4 4 0 01-4-4V20a4 4 0 014-4h20a4 4 0 014 4z" }),
            React.createElement("path", { fill: "#fff", d: "M38 23v10a4 4 0 01-4 4H21a4 4 0 01-4-4V23a4 4 0 014-4h13a4 4 0 014 4z" }),
            React.createElement("path", { stroke: "#C6F", strokeLinecap: "round", strokeLinejoin: "round", d: "M36 24l-7 7-5-5-6 5" }),
            React.createElement("path", { stroke: "#C6F", strokeLinecap: "round", strokeLinejoin: "round", d: "M33 24h3v3" }),
            React.createElement("path", { stroke: "#ADADAD", strokeLinecap: "round", strokeLinejoin: "round", d: "M37 36H20a2 2 0 01-2-2V20" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Analytics3D_svg__filter0_d_2422_397", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.7808 0 0 0 0 0.4224 0 0 0 0 0.96 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2422_397" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2422_397", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgAnalytics3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Analytics3D.js.map