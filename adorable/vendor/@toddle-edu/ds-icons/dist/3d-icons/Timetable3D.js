import * as React from "react";
function SvgTimetable3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Timetable3D_svg__filter0_d_2192_13)" },
            React.createElement("path", { fill: "#fff", d: "M40 37V19a4 4 0 00-4-4H18a4 4 0 00-4 4v18a4 4 0 004 4h18a4 4 0 004-4z" }),
            React.createElement("rect", { width: 4, height: 4, x: 18, y: 25, fill: "#FFE0D6", rx: 1 }),
            React.createElement("rect", { width: 4, height: 4, x: 18, y: 32, fill: "#FFE0D6", rx: 1 }),
            React.createElement("rect", { width: 4, height: 4, x: 25, y: 25, fill: "#FFE0D6", rx: 1 }),
            React.createElement("rect", { width: 4, height: 4, x: 25, y: 32, fill: "#FFE0D6", rx: 1 }),
            React.createElement("rect", { width: 4, height: 4, x: 32, y: 25, fill: "#FFE0D6", rx: 1 }),
            React.createElement("rect", { width: 4, height: 4, x: 32, y: 32, fill: "#FFE0D6", rx: 1 }),
            React.createElement("path", { fill: "#FF865D", d: "M40 21v-2a4 4 0 00-4-4H18a4 4 0 00-4 4v2h26z" }),
            React.createElement("path", { stroke: "#707070", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 0.5, d: "M27 17v-3M34.5 17c.276 0 .5-.672.5-1.5s-.224-1.5-.5-1.5-.5.672-.5 1.5M20 15.5c0-.828-.224-1.5-.5-1.5s-.5.672-.5 1.5.224 1.5.5 1.5M24 15.5c0-.828-.224-1.5-.5-1.5s-.5.672-.5 1.5.224 1.5.5 1.5M30.5 17c.276 0 .5-.672.5-1.5s-.224-1.5-.5-1.5-.5.672-.5 1.5" }),
            React.createElement("path", { fill: "#FF865D", d: "M37 42a5 5 0 100-10 5 5 0 000 10z" }),
            React.createElement("path", { fill: "#fff", fillRule: "evenodd", d: "M37 34.5a.5.5 0 01.5.5v1.793l1.187 1.187a.5.5 0 11-.707.707l-1.333-1.333A.5.5 0 0136.5 37v-2a.5.5 0 01.5-.5z", clipRule: "evenodd" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Timetable3D_svg__filter0_d_2192_13", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.86 0 0 0 0 0.465991 0 0 0 0 0.310661 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_13" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_13", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgTimetable3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Timetable3D.js.map