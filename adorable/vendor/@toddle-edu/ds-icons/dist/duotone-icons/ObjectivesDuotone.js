var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
import { DuotoneIconShadeColorMap } from "../utils/helpers";
const SvgObjectivesDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", d: "M29 16c0 7.18-5.82 13-13 13S3 23.18 3 16 8.82 3 16 3s13 5.82 13 13z" }),
        React.createElement("path", { fill: "#fff", d: "M25 16a9 9 0 11-18 0 9 9 0 0118 0z" }),
        React.createElement("path", { fill: colorPair.light, d: "M21 16a5 5 0 11-10 0 5 5 0 0110 0z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M26 2.5a.5.5 0 111 0V5h2.5a.5.5 0 010 1h-2.793L25.54 7.168A12.954 12.954 0 0129 16c0 7.18-5.82 13-13 13S3 23.18 3 16 8.82 3 16 3c3.41 0 6.513 1.313 8.832 3.46L26 5.294V2.5zM16 28c6.627 0 12-5.373 12-12 0-3.134-1.201-5.987-3.169-8.124l-2.123 2.123A9 9 0 1122 9.292l2.123-2.124A11.957 11.957 0 0016 4C9.373 4 4 9.373 4 16s5.373 12 12 12zm0-20a7.97 7.97 0 015.292 2l-2.128 2.128a5 5 0 10.707.707L22 10.707A8 8 0 1116 8zm0 4c.924 0 1.776.313 2.453.84l-2.806 2.806a.5.5 0 00.707.707l2.806-2.806A4 4 0 1116 12z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgObjectivesDuotone);
MemoForwardRef.displayName = "Objectives";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ObjectivesDuotone.js.map