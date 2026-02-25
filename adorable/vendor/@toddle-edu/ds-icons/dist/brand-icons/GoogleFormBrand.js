import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgGoogleFormBrand = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#754CBD", d: "M19 2H8a4 4 0 00-4 4v20a4 4 0 004 4h16a4 4 0 004-4V11l-9-9z" }),
        React.createElement("path", { fill: "#815CC3", fillOpacity: 0.2, d: "M18.586 2H8a4 4 0 00-4 4v20a4 4 0 004 4h16a4 4 0 004-4V11l-8.707-8.707A1 1 0 0018.586 2z" }),
        React.createElement("path", { fill: "url(#GoogleFormBrand_svg__paint0_linear_4236_529)", d: "M19.5 10l8.5 9v-8l-8.5-1z" }),
        React.createElement("path", { fill: "#B39DDB", d: "M19 2v6.5c-.017 1.163 1.174 2.481 2.5 2.5H28l-9-9z" }),
        React.createElement("path", { fill: "#fff", d: "M11.5 15.25a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0zM13 14.5h10V16H13v-1.5zM11.5 18.75a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0zM13 18h10v1.5H13V18zM11.5 22.25a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0zM13 21.5h10V23H13v-1.5z" }),
        React.createElement("defs", null,
            React.createElement("linearGradient", { id: "GoogleFormBrand_svg__paint0_linear_4236_529", x1: 16.706, x2: 16.706, y1: 0.251, y2: 23.254, gradientUnits: "userSpaceOnUse" },
                React.createElement("stop", { stopColor: "#311B92", stopOpacity: 0.2 }),
                React.createElement("stop", { offset: 1, stopColor: "#311B92", stopOpacity: 0.2 })))));
});
const MemoForwardRef = React.memo(SvgGoogleFormBrand);
MemoForwardRef.displayName = "GoogleForm";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=GoogleFormBrand.js.map