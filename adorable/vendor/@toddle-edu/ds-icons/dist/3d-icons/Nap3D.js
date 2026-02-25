import * as React from "react";
function SvgNap3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Nap3D_svg__filter0_d_2180_3983)" },
            React.createElement("path", { fill: "#FA0", d: "M28.001 14c-7.732 0-14 6.267-14 14 0 7.731 6.268 14 14 14s14-6.269 14-14c0-7.733-6.268-14-14-14z" }),
            React.createElement("path", { stroke: "#B35A00", strokeLinecap: "round", strokeLinejoin: "round", d: "M31 29v0a2.828 2.828 0 004 0v0M21 29v0a2.828 2.828 0 004 0v0" }),
            React.createElement("path", { fill: "#B35A00", d: "M30 34.58c0 .784-.895 1.42-2 1.42s-2-.636-2-1.42c0-.784.895-.546 2-.546s2-.238 2 .546z" }),
            React.createElement("path", { stroke: "#77F", strokeLinecap: "round", strokeLinejoin: "round", d: "M29.001 19.5h2l-2 2h2M32.499 17h3l-3 3h3M36 18.5h4l-4 4h4" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Nap3D_svg__filter0_d_2180_3983", width: 72, height: 72, x: -12, y: -4, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 4 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.85 0 0 0 0 0.497098 0 0 0 0 0 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2180_3983" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2180_3983", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgNap3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Nap3D.js.map