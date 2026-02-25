import * as React from "react";
function SvgStudentProfile3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#StudentProfile3D_svg__filter0_d_2192_23)" },
            React.createElement("path", { fill: "#fff", d: "M18 40a4 4 0 01-4-4V20a4 4 0 014-4h20a4 4 0 014 4v16a4 4 0 01-4 4H18z" }),
            React.createElement("rect", { width: 10, height: 10, x: 18, y: 23, fill: "#FFDAE4", rx: 5 }),
            React.createElement("mask", { id: "StudentProfile3D_svg__a", style: {
                    maskType: "alpha",
                }, width: 10, height: 10, x: 18, y: 23, maskUnits: "userSpaceOnUse" },
                React.createElement("path", { fill: "#E3E3FC", d: "M23 33a5 5 0 100-10 5 5 0 000 10z" })),
            React.createElement("g", { fill: "#FF668F", mask: "url(#StudentProfile3D_svg__a)" },
                React.createElement("path", { d: "M23.23 29.212a1.962 1.962 0 100-3.924 1.962 1.962 0 000 3.924z" }),
                React.createElement("rect", { width: 7.846, height: 7.846, x: 19.308, y: 29.865, rx: 3.269 })),
            React.createElement("rect", { width: 8, height: 1, x: 30, y: 25, fill: "#8F8F8F", rx: 0.5 }),
            React.createElement("rect", { width: 8, height: 1, x: 30, y: 28, fill: "#8F8F8F", rx: 0.5 }),
            React.createElement("rect", { width: 8, height: 1, x: 30, y: 31, fill: "#8F8F8F", rx: 0.5 })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "StudentProfile3D_svg__filter0_d_2192_23", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.941176 0 0 0 0 0.356863 0 0 0 0 0.513726 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_23" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_23", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgStudentProfile3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=StudentProfile3D.js.map