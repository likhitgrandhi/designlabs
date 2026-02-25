import * as React from "react";
function SvgToilet3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Toilet3D_svg__filter0_d_2180_3989)" },
            React.createElement("path", { fill: "#fff", d: "M40 15.999H16a1 1 0 00-1 1V28.94a6 6 0 001.264 3.684l3.934 5.058A6 6 0 0024.934 40h6.131a6 6 0 004.737-2.317l3.934-5.058A6 6 0 0041 28.94V17a1 1 0 00-1-1z" }),
            React.createElement("mask", { id: "Toilet3D_svg__a", style: {
                    maskType: "alpha",
                }, width: 26, height: 25, x: 15, y: 15, maskUnits: "userSpaceOnUse" },
                React.createElement("path", { fill: "#fff", d: "M40 16H16a1 1 0 00-1 1v11.94a6 6 0 001.264 3.684l3.934 5.059a6 6 0 004.736 2.316h6.131a6 6 0 004.737-2.316l3.934-5.059A6 6 0 0041 28.941V16.999a1 1 0 00-1-1z" })),
            React.createElement("g", { fill: "#E6E6E6", mask: "url(#Toilet3D_svg__a)" },
                React.createElement("circle", { cx: 18, cy: 36.999, r: 7 }),
                React.createElement("circle", { cx: 38, cy: 36.999, r: 7 })),
            React.createElement("path", { fill: "#E6E6E6", d: "M15 22h7v3h-7v-3zM15 18.001h2v1h-2v-1zM19 18.001h2v1h-2v-1zM23 18.001h2v1h-2v-1zM27 18.001h2v1h-2v-1zM31 18.001h2v1h-2v-1zM35 18.001h2v1h-2v-1zM39 18.001h2v1h-2v-1z" }),
            React.createElement("path", { fill: "#00C4DB", d: "M14 22.001a1 1 0 011-1h6v3h-6a1 1 0 01-1-1v-1z" }),
            React.createElement("path", { fill: "#E6E6E6", d: "M34 22h7v3h-7v-3z" }),
            React.createElement("path", { fill: "#00C4DB", d: "M35 21.001h6a1 1 0 011 1v1a1 1 0 01-1 1h-6v-3z" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Toilet3D_svg__filter0_d_2180_3989", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.054902 0 0 0 0 0.643137 0 0 0 0 0.709804 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2180_3989" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2180_3989", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgToilet3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Toilet3D.js.map