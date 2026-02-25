import * as React from "react";
function SvgAiTutor3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#AITutor3D_svg__filter0_d_3886_1169)" },
            React.createElement("path", { fill: "#fff", d: "M16 18a4 4 0 014-4h16a4 4 0 014 4v20a4 4 0 01-4 4H20a4 4 0 01-4-4V18z" }),
            React.createElement("path", { fill: "#C6F", d: "M28.7 28.298c-.132.45-.768.45-.9 0l-.7-2.397-2.398-.701c-.45-.132-.45-.768 0-.9l2.397-.7.701-2.398c.132-.45.768-.45.9 0l.7 2.397 2.398.701c.45.132.45.768 0 .9l-2.397.7-.701 2.398zM32.225 22.566a.235.235 0 01-.45 0l-.303-1.038-1.038-.303a.235.235 0 010-.45l1.038-.303.303-1.038a.235.235 0 01.45 0l.303 1.038 1.038.303a.235.235 0 010 .45l-1.038.303-.303 1.038z" }),
            React.createElement("rect", { width: 12, height: 1, x: 22, y: 32, fill: "#ADADAD", rx: 0.5 }),
            React.createElement("rect", { width: 12, height: 1, x: 22, y: 36, fill: "#ADADAD", rx: 0.5 })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "AITutor3D_svg__filter0_d_3886_1169", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.7808 0 0 0 0 0.4224 0 0 0 0 0.96 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_3886_1169" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_3886_1169", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgAiTutor3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=AiTutor3D.js.map