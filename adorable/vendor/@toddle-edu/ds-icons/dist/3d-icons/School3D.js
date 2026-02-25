import * as React from "react";
function SvgSchool3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#School3D_svg__filter0_d_2192_39)" },
            React.createElement("path", { fill: "#FA0", d: "M15 24h26v14a4 4 0 01-4 4H19a4 4 0 01-4-4V24z" }),
            React.createElement("path", { fill: "#FA0", stroke: "#FA0", d: "M19.573 19.135a2.167 2.167 0 011.532-.635h13.79c.575 0 1.126.228 1.532.635l4.366 4.365H15.207l4.366-4.365z" }),
            React.createElement("path", { fill: "#FFC640", d: "M20 23l8-8 8 8v19H20V23z" }),
            React.createElement("path", { stroke: "#FA0", strokeLinecap: "round", d: "M28 15v-1.5" }),
            React.createElement("path", { stroke: "#FA0", strokeLinecap: "round", strokeLinejoin: "round", d: "M19 24l9-9 9 9" }),
            React.createElement("path", { fill: "#FF668F", d: "M28 13l5.415 1.805c.108.036.082.195-.031.195H28v-2z" }),
            React.createElement("circle", { cx: 4, cy: 4, r: 4, fill: "#fff", transform: "matrix(-1 0 0 1 32 23)" }),
            React.createElement("path", { stroke: "#FA0", strokeLinecap: "round", strokeLinejoin: "round", d: "M28 27v-1.5M28 27l-1 1" }),
            React.createElement("path", { fill: "#fff", d: "M25 37a3 3 0 116 0v5h-6v-5z" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "School3D_svg__filter0_d_2192_39", width: 72, height: 72, x: -12, y: -4, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 4 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.85 0 0 0 0 0.497098 0 0 0 0 0 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2192_39" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2192_39", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgSchool3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=School3D.js.map