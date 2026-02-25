import * as React from "react";
function SvgFamily3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Family3D_svg__filter0_d_2192_38)" },
            React.createElement("path", { fill: "#FF668F", d: "M33 20a3 3 0 100-6 3 3 0 000 6zM27 25a4 4 0 014-4h4a4 4 0 014 4v5.5a1 1 0 01-1 1h-1V40a2 2 0 01-2 2h-6V31.5h-1a1 1 0 01-1-1V25zM23 22a3 3 0 100-6 3 3 0 000 6z" }),
            React.createElement("path", { fill: "#FF668F", d: "M27 42v-5h1.674a1 1 0 00.962-1.275l-2.812-9.84a3.977 3.977 0 00-7.648 0l-2.812 9.84A1 1 0 0017.326 37H19v3a2 2 0 002 2h6z" }),
            React.createElement("path", { fill: "#fff", d: "M27.5 30a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM23 34a4 4 0 014-4h1a4 4 0 014 4v1.714a1 1 0 01-1 1h-1V42h-5v-5.286h-1a1 1 0 01-1-1V34z" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Family3D_svg__filter0_d_2192_38", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.941176 0 0 0 0 0.356863 0 0 0 0 0.513726 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_38" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_38", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgFamily3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Family3D.js.map