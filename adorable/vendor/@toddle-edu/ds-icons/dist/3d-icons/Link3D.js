import * as React from "react";
function SvgLink3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Link3D_svg__filter0_d_2180_3985)" },
            React.createElement("path", { fill: "#fff", d: "M15 19a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H19a4 4 0 01-4-4V19z" }),
            React.createElement("path", { fill: "#ADADAD", d: "M19.903 32h.813l.625 2.15h.012l.644-2.15h.8l.65 2.15h.012l.638-2.15h.781l-1.037 3h-.763l-.681-2.1h-.013L21.71 35h-.762l-1.044-3zM24.926 32h.813l.625 2.15h.012L27.02 32h.8l.65 2.15h.013L29.12 32h.781l-1.037 3H28.1l-.681-2.1h-.013l-.674 2.1h-.763l-1.044-3zM29.95 32h.812l.625 2.15h.012l.644-2.15h.8l.65 2.15h.013l.637-2.15h.782l-1.038 3h-.763l-.68-2.1h-.013l-.675 2.1h-.763l-1.043-3zM34.597 34.525a.47.47 0 01.144-.344.497.497 0 01.356-.143c.133 0 .25.045.35.137.1.092.15.204.15.338a.46.46 0 01-.15.343.476.476 0 01-.35.144.517.517 0 01-.463-.288.47.47 0 01-.037-.187z" }),
            React.createElement("circle", { cx: 28, cy: 24, r: 4, stroke: "#00C4DB" }),
            React.createElement("path", { stroke: "#00C4DB", d: "M32 24h-8M28 20s-1.333 2-1.333 4S28 28 28 28M28 20s1.333 2 1.333 4S28 28 28 28" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Link3D_svg__filter0_d_2180_3985", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.054902 0 0 0 0 0.643137 0 0 0 0 0.709804 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2180_3985" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2180_3985", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgLink3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Link3D.js.map