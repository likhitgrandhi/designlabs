import * as React from "react";
function SvgPencil3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Pencil3D_svg__filter0_d_2180_3988)" },
            React.createElement("path", { fill: "#fff", d: "M16 40h6l-6-6v6z" }),
            React.createElement("path", { fill: "#FA0", d: "M22 40l-6-6 15.586-15.586a2 2 0 012.828 0l3.172 3.172a2 2 0 010 2.828L22 40z" }),
            React.createElement("path", { fill: "#FF668F", d: "M38 24l-6-6 1.114-1.114a2.667 2.667 0 013.772 0l2.228 2.228a2.667 2.667 0 010 3.772L38 24z" }),
            React.createElement("path", { fill: "#fff", d: "M37 25l-6-6 1-1 6 6-1 1z" }),
            React.createElement("path", { fill: "#707070", d: "M19 40h-3v-3l3 3z" }),
            React.createElement("path", { stroke: "#707070", strokeLinecap: "round", strokeLinejoin: "round", d: "M27 40h12" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Pencil3D_svg__filter0_d_2180_3988", width: 72, height: 72, x: -12, y: -4, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 4 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.85 0 0 0 0 0.497098 0 0 0 0 0 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2180_3988" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2180_3988", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgPencil3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Pencil3D.js.map