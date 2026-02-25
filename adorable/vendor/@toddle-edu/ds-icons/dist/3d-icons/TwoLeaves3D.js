import * as React from "react";
function SvgTwoLeaves3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { stroke: "#8EC80A", strokeLinecap: "round", strokeLinejoin: "round", filter: "url(#TwoLeaves3D_svg__filter0_d_2426_343)" },
            React.createElement("path", { fill: "#E3F1C3", d: "M18 26.635c0-3.378 1.418-6.602 3.908-8.884l2.74-2.512a2 2 0 012.703 0l2.74 2.512A12.053 12.053 0 0134 26.635v.766c0 4.845-3.165 9.122-7.799 10.537a.688.688 0 01-.402 0A11.019 11.019 0 0118 27.401v-.766z" }),
            React.createElement("path", { d: "M26 23v18.5" }),
            React.createElement("path", { fill: "#fff", d: "M27.712 27.802a8.81 8.81 0 016.23-2.58h2.87c1.086 0 1.966.88 1.966 1.967v2.869a8.81 8.81 0 01-2.58 6.23l-.144.144a8.528 8.528 0 01-9.845 1.597.533.533 0 01-.238-.238 8.528 8.528 0 011.597-9.845l.144-.144z" }),
            React.createElement("path", { d: "M34 30l-8 8" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "TwoLeaves3D_svg__filter0_d_2426_343", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.449524 0 0 0 0 0.64 0 0 0 0 0 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2426_343" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2426_343", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgTwoLeaves3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=TwoLeaves3D.js.map