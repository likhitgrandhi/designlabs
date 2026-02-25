import * as React from "react";
function SvgInvite3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 56 56", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { filter: "url(#Invite3D_svg__filter0_d_2180_4257)" },
            React.createElement("path", { fill: "#D97B00", d: "M26.277 15.457L15 25l13 9.5L41 25l-11.277-9.543a2.667 2.667 0 00-3.445 0z" }),
            React.createElement("path", { fill: "#fff", d: "M18 20a2 2 0 012-2h16a2 2 0 012 2v14a2 2 0 01-2 2H20a2 2 0 01-2-2V20z" }),
            React.createElement("path", { stroke: "#ADADAD", strokeLinecap: "round", strokeLinejoin: "round", d: "M24 23h8M24 26h8" }),
            React.createElement("path", { fill: "#FA0", d: "M15 25l15.368 11.177C32.457 37.696 31.382 41 28.799 41H19a4 4 0 01-4-4V25z" }),
            React.createElement("path", { fill: "#FA0", d: "M41 25v12a4 4 0 01-4 4H19l22-16z" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Invite3D_svg__filter0_d_2180_4257", width: 72, height: 72, x: -12, y: -4, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -4, dy: 4 }),
                React.createElement("feGaussianBlur", { stdDeviation: 4 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.85 0 0 0 0 0.497098 0 0 0 0 0 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_2180_4257" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow_2180_4257", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgInvite3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Invite3D.js.map