import * as React from "react";
function SvgMail3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 104 104", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Mail3D_svg__filter0_d)" },
            React.createElement("path", { fill: "#FFAB00", d: "M29.25 39a6.5 6.5 0 016.5-6.5h32.5a6.5 6.5 0 016.5 6.5v26a6.5 6.5 0 01-6.5 6.5h-32.5a6.5 6.5 0 01-6.5-6.5V39z" }),
            React.createElement("mask", { id: "Mail3D_svg__a", width: 46, height: 40, x: 29, y: 32, maskUnits: "userSpaceOnUse" },
                React.createElement("path", { fill: "#FFAB00", d: "M29.25 39a6.5 6.5 0 016.5-6.5h32.5a6.5 6.5 0 016.5 6.5v26a6.5 6.5 0 01-6.5 6.5h-32.5a6.5 6.5 0 01-6.5-6.5V39z" })),
            React.createElement("g", { mask: "url(#Mail3D_svg__a)" },
                React.createElement("path", { fill: "#FFBD33", d: "M48.535 52.215L29.25 71.5h45.5L55.465 52.215a4.9 4.9 0 00-6.93 0z" }),
                React.createElement("path", { fill: "#FFDF99", d: "M48.535 51.785L29.25 32.5h45.499L55.465 51.785a4.9 4.9 0 01-6.93 0z" }))),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Mail3D_svg__filter0_d", width: 120, height: 120, x: -16, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -8, dy: 8 }),
                React.createElement("feGaussianBlur", { stdDeviation: 4 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.443137 0 0 0 0 0.443137 0 0 0 0 0.443137 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgMail3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Mail3D.js.map