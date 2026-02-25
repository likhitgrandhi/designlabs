import * as React from "react";
function SvgJournal3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Journal3D_svg__filter0_d_2192_28)" },
            React.createElement("path", { fill: "#fff", d: "M40 38V18a4 4 0 00-4-4H20a4 4 0 00-4 4v20a4 4 0 004 4h16a4 4 0 004-4z" }),
            React.createElement("path", { fill: "#FF668F", d: "M31 19v-5h4v5l-2-1.778L31 19z" }),
            React.createElement("path", { fill: "#BFFBFB", d: "M23 24a1 1 0 011-1h10a1 1 0 011 1v8a1 1 0 01-1 1H24a1 1 0 01-1-1v-8z" }),
            React.createElement("path", { stroke: "#00C4DB", strokeLinecap: "round", d: "M26 26h6M26 29h3" }),
            React.createElement("path", { stroke: "#ADADAD", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 0.5, d: "M18 28h-3M18 20.5c0-.276-.672-.5-1.5-.5s-1.5.224-1.5.5.672.5 1.5.5M16.5 35c-.828 0-1.5.224-1.5.5s.672.5 1.5.5 1.5-.224 1.5-.5M16.5 31c-.828 0-1.5.224-1.5.5s.672.5 1.5.5 1.5-.224 1.5-.5M18 24.5c0-.276-.672-.5-1.5-.5s-1.5.224-1.5.5.672.5 1.5.5" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Journal3D_svg__filter0_d_2192_28", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.054902 0 0 0 0 0.643137 0 0 0 0 0.709804 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_28" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_28", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgJournal3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Journal3D.js.map