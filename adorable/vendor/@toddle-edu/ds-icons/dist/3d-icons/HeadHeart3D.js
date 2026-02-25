import * as React from "react";
function SvgHeadHeart3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#HeadHeart3D_svg__filter0_d_2854_8491)" },
            React.createElement("path", { fill: "#fff", d: "M38 25.5a11.5 11.5 0 10-18.83 8.86l7.33-8.86H38z" }),
            React.createElement("path", { fill: "#fff", d: "M19 25h19l1.737 6.08a1 1 0 01-.645 1.223L37 33l-.632 4.424A3 3 0 0133.398 40h-3.78a1 1 0 00-.894.553l-.448.894a1 1 0 01-.894.553H21a2 2 0 01-2-2V25z" }),
            React.createElement("path", { fill: "#FF668F", d: "M24.826 20.5a3.08 3.08 0 00-3.076 3.083c0 .763.278 1.463.737 2.002l.113.142a17.423 17.423 0 003.882 3.592c.373.252.863.24 1.223-.03l.254-.19a18.007 18.007 0 003.223-3.107l.302-.374a3.076 3.076 0 00.766-2.035 3.08 3.08 0 00-3.076-3.083c-.85 0-1.618.345-2.174.901a3.064 3.064 0 00-2.174-.901z" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "HeadHeart3D_svg__filter0_d_2854_8491", width: 64, height: 64, x: -8, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 2 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.462745 0 0 0 0 0.4 0 0 0 0 0.94902 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2854_8491" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2854_8491", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgHeadHeart3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=HeadHeart3D.js.map