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
const SvgFrame20Duotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("circle", { cx: 16, cy: 14, r: 3.5, stroke: colorPair.dark }),
        React.createElement("path", { stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M23.141 21A9.967 9.967 0 0026 14c0-5.523-4.477-10-10-10S6 8.477 6 14a9.968 9.968 0 002.859 7" }),
        React.createElement("path", { stroke: colorPair.dark, d: "M6.688 28.112C7.563 23.77 11.4 20.5 16 20.5s8.437 3.27 9.312 7.612c.142.704-.449 1.388-1.312 1.388H8c-.863 0-1.454-.684-1.312-1.388z" }),
        React.createElement("path", { fill: colorPair.light, stroke: colorPair.dark, d: "M14 3a.5.5 0 01.5-.5h3a.5.5 0 01.5.5v3a.5.5 0 01-.5.5h-3A.5.5 0 0114 6V3zM4 13a2.5 2.5 0 115 0 2.5 2.5 0 01-5 0z" }),
        React.createElement("path", { fill: colorPair.light, stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M23 15l2.5-4 2.5 4h-5z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgFrame20Duotone);
MemoForwardRef.displayName = "Frame20";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=Frame20Duotone.js.map