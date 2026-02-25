import * as React from "react";
function SvgPlanningInsights3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#PlanningInsights3D_svg__filter0_d_3646_6878)" },
            React.createElement("path", { fill: "#fff", d: "M41 36V20a4 4 0 00-4-4H19a4 4 0 00-4 4v16a4 4 0 004 4h18a4 4 0 004-4z" }),
            React.createElement("path", { stroke: "#CCC", strokeLinecap: "round", strokeLinejoin: "round", d: "M37 35H22a2 2 0 01-2-2V21" }),
            React.createElement("path", { stroke: "#00B993", strokeLinecap: "round", d: "M24.5 27v5M27.5 24v8M30.5 22v10M33.5 27v5" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "PlanningInsights3D_svg__filter0_d_3646_6878", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.027451 0 0 0 0 0.658824 0 0 0 0 0.521569 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_3646_6878" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_3646_6878", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgPlanningInsights3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=PlanningInsights3D.js.map