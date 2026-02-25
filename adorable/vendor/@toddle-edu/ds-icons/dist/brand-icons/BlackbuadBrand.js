import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgBlackbuadBrand = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "url(#BlackbuadBrand_svg__paint0_linear_2418_2047)", d: "M2 16c0 7.732 6.268 14 14 14s14-6.268 14-14S23.732 2 16 2 2 8.268 2 16z" }),
        React.createElement("path", { fill: "#fff", fillRule: "evenodd", d: "M10.023 10h1.954v3.856l.134-.057c3.188-1.367 6.703 1.026 6.703 4.461 0 2.668-2.206 4.853-4.892 4.767a4.742 4.742 0 01-3.39-1.584l-.509-.57V10zm1.954 5.981v4.147l.014.015c.508.571 1.229.908 1.993.932 1.564.05 2.876-1.23 2.876-2.815 0-2.067-2.11-3.467-3.98-2.666l-.903.387z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#FFFBFB", d: "M24.357 19.08l-3.865 2.147a.2.2 0 01-.283-.25l.587-1.467a1.5 1.5 0 00.03-1.031l-.642-1.926a.2.2 0 01.301-.23l3.878 2.586a.1.1 0 01-.006.17z" }),
        React.createElement("defs", null,
            React.createElement("linearGradient", { id: "BlackbuadBrand_svg__paint0_linear_2418_2047", x1: 16, x2: 16, y1: 30, y2: 0.5, gradientUnits: "userSpaceOnUse" },
                React.createElement("stop", { offset: 0.383, stopColor: "#0CD974" }),
                React.createElement("stop", { offset: 1, stopColor: "#01D0F3" })))));
});
const MemoForwardRef = React.memo(SvgBlackbuadBrand);
MemoForwardRef.displayName = "Blackbuad";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=BlackbuadBrand.js.map