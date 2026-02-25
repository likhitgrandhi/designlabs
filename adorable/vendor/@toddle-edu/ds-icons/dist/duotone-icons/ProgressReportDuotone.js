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
const SvgProgressReportDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", d: "M4 6a4 4 0 014-4h16a4 4 0 014 4v20a4 4 0 01-4 4H8a4 4 0 01-4-4V6z" }),
        React.createElement("path", { fill: colorPair.light, d: "M4.5 5.988a3.5 3.5 0 013.5-3.5v27.02a3.5 3.5 0 01-3.5-3.5V5.989z" }),
        React.createElement("rect", { width: 10, height: 10, x: 13, y: 7, fill: colorPair.light, rx: 5 }),
        React.createElement("mask", { id: "ProgressReportDuotone_svg__a", style: {
                maskType: "alpha",
            }, width: 10, height: 10, x: 13, y: 7, maskUnits: "userSpaceOnUse" },
            React.createElement("path", { fill: colorPair.light, d: "M18 17a5 5 0 100-10 5 5 0 000 10z" })),
        React.createElement("g", { fill: colorPair.dark, mask: "url(#ProgressReportDuotone_svg__a)" },
            React.createElement("path", { d: "M17.375 13.563a3.125 3.125 0 00-3.125 3.124v1.25c0 1.726 1.4 3.125 3.125 3.125h1.25c1.726 0 3.125-1.399 3.125-3.125v-1.25c0-1.725-1.4-3.125-3.125-3.125h-1.25zM19.875 11.063a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0z" })),
        React.createElement("path", { fill: colorPair.dark, d: "M13.5 21.25a.5.5 0 01.5-.5h8a.5.5 0 010 1h-8a.5.5 0 01-.5-.5zM13.5 24.25a.5.5 0 01.5-.5h8a.5.5 0 010 1h-8a.5.5 0 01-.5-.5z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M3.5 6A4.5 4.5 0 018 1.5h16A4.5 4.5 0 0128.5 6v20a4.5 4.5 0 01-4.5 4.5H8A4.5 4.5 0 013.5 26V6zM8 2.5A3.5 3.5 0 004.5 6v20A3.5 3.5 0 008 29.5v-27zm16 27H9v-27h15A3.5 3.5 0 0127.5 6v20a3.5 3.5 0 01-3.5 3.5z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgProgressReportDuotone);
MemoForwardRef.displayName = "ProgressReport";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ProgressReportDuotone.js.map