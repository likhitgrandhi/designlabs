import * as React from "react";
function SvgFood3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Food3D_svg__filter0_d_2180_3987)" },
            React.createElement("path", { fill: "#8EC80A", d: "M33.717 14a5 5 0 00-4.24 2.35l-1.325 2.12A1 1 0 0029 20h2.5a5 5 0 004-2l1.8-2.4a1 1 0 00-.8-1.6h-2.783z" }),
            React.createElement("path", { stroke: "#F04C54", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M28 26.5v-4.186a8 8 0 00-2.343-5.657L25 16" }),
            React.createElement("path", { fill: "#FF666E", d: "M24.296 21.828a4.88 4.88 0 00-5.23 1.56 11.345 11.345 0 00.597 15.069l1.735 1.802a4.29 4.29 0 004.294 1.142l1.966-.575c.55-.16 1.134-.16 1.684 0l1.748.511a4.446 4.446 0 004.616-1.365l1.62-1.88c3.49-4.051 3.764-9.96.664-14.317a4.981 4.981 0 00-5.547-1.866l-3.046.955a3 3 0 01-1.793 0l-3.308-1.036z" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Food3D_svg__filter0_d_2180_3987", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.941176 0 0 0 0 0.356863 0 0 0 0 0.513726 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2180_3987" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2180_3987", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgFood3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Food3D.js.map