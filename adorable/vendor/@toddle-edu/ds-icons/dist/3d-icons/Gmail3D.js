import * as React from "react";
function SvgGmail3D(props, svgRef) {
    return (React.createElement("svg", Object.assign({ width: 104, height: 104, fill: "none", viewBox: "0 0 104 104", ref: svgRef, "aria-hidden": true }, props),
        React.createElement("g", { fillRule: "evenodd", clipRule: "evenodd", filter: "url(#Gmail3D_svg__filter0_d)" },
            React.createElement("path", { fill: "#F75961", d: "M52 38.047c4.272 0 7.154 1.845 8.797 3.387l6.42-6.269C63.274 31.5 58.142 29.25 52 29.25c-8.898 0-16.582 5.106-20.323 12.538l7.355 5.713c1.846-5.486 6.952-9.454 12.968-9.454z" }),
            React.createElement("path", { fill: "#4285F4", d: "M73.84 52.505c0-1.87-.152-3.235-.48-4.65H52v8.442h12.538c-.253 2.098-1.618 5.258-4.651 7.381l7.179 5.561c4.297-3.968 6.774-9.807 6.774-16.734z" }),
            React.createElement("path", { fill: "#FFAB00", d: "M39.058 56.5a14.004 14.004 0 01-.759-4.5c0-1.567.279-3.084.733-4.5l-7.355-5.712A22.769 22.769 0 0029.25 52c0 3.665.885 7.128 2.427 10.212l7.38-5.713z" }),
            React.createElement("path", { fill: "#34A853", d: "M52 74.75c6.142 0 11.299-2.022 15.065-5.51l-7.178-5.562c-1.922 1.34-4.5 2.275-7.887 2.275-6.016 0-11.122-3.968-12.942-9.454l-7.356 5.713C35.442 69.644 43.102 74.75 52 74.75z" })),
        React.createElement("defs", null,
            React.createElement("filter", { id: "Gmail3D_svg__filter0_d", width: 120, height: 120, x: -16, y: 0, colorInterpolationFilters: "sRGB", filterUnits: "userSpaceOnUse" },
                React.createElement("feFlood", { floodOpacity: 0, result: "BackgroundImageFix" }),
                React.createElement("feColorMatrix", { in: "SourceAlpha", result: "hardAlpha", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" }),
                React.createElement("feOffset", { dx: -8, dy: 8 }),
                React.createElement("feGaussianBlur", { stdDeviation: 4 }),
                React.createElement("feColorMatrix", { values: "0 0 0 0 0.443137 0 0 0 0 0.443137 0 0 0 0 0.443137 0 0 0 0.4 0" }),
                React.createElement("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "effect1_dropShadow", result: "shape" })))));
}
const ForwardRef = React.forwardRef(SvgGmail3D);
const MemoForwardRef = React.memo(ForwardRef);
export default MemoForwardRef;
//# sourceMappingURL=Gmail3D.js.map