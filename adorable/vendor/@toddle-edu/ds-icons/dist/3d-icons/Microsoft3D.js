import * as React from "react";
function SvgMicrosoft3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 104 104", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Microsoft3D_svg__filter0_d)" },
            React.createElement("path", { fill: "#F75961", d: "M30.875 30.875H52V52H30.875z" }),
            React.createElement("path", { fill: "#00A4EF", d: "M30.875 52H52v21.125H30.875z" }),
            React.createElement("path", { fill: "#8BC216", d: "M52 30.875h21.125V52H52z" }),
            React.createElement("path", { fill: "#FFAB00", d: "M52 52h21.125v21.125H52z" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Microsoft3D_svg__filter0_d", width: 120, height: 120, x: -16, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -8, dy: 8 }),
                React.createElement("feGaussianBlur", { stdDeviation: 4 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.443137 0 0 0 0 0.443137 0 0 0 0 0.443137 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgMicrosoft3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Microsoft3D.js.map