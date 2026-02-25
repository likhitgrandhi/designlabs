import * as React from "react";
function SvgSettings3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Settings3D_svg__filter0_d_2192_43)" },
            React.createElement("path", { fill: "#fff", fillRule: "evenodd", d: "M17.5 21.206l1.647 1.647-.823 2.265h-2.471c-1.03 0-1.853.823-1.853 1.853v1.647c0 1.03.824 1.853 1.853 1.853h2.47l.824 2.47-1.647 1.647c-.618.618-.618 1.853 0 2.47l1.235 1.236c.618.618 1.853.618 2.47 0l1.648-1.647 2.265 1.03v2.47c0 1.03.823 1.853 1.853 1.853h1.853c1.029 0 1.852-.824 1.852-1.853v-2.47l2.265-1.03 1.647 1.647c.618.618 1.853.618 2.47 0l1.236-1.647c.618-.618.618-1.853 0-2.47l-1.647-1.648 1.03-2.264h2.47c1.03 0 1.853-.824 1.853-1.853v-1.647c0-1.03-.824-1.853-1.853-1.853h-2.47l-1.03-2.265L38.294 21a1.616 1.616 0 000-2.265l-1.03-1.03-.617-.532c-.617-.618-1.647-.085-2.265.533l-1.647 1.647-2.264-1.03v-2.47c0-1.03-.824-1.853-1.853-1.853H26.97c-1.03 0-1.853.823-1.853 1.853v2.265l-2.265 1.03-1.647-1.648c-.618-.618-1.853-.618-2.47 0L17.5 18.735c-.618.618-.618 1.853 0 2.47zM32.667 28a4.667 4.667 0 11-9.334 0 4.667 4.667 0 019.334 0z", clipRule: "evenodd" }),
            React.createElement("circle", { cx: 28, cy: 28, r: 7.5, stroke: "#7FEAF6" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Settings3D_svg__filter0_d_2192_43", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.054902 0 0 0 0 0.643137 0 0 0 0 0.709804 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_43" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_43", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgSettings3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Settings3D.js.map