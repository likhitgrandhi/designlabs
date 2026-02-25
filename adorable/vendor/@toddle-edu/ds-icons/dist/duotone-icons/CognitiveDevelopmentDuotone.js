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
const SvgCognitiveDevelopmentDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M16.5 2C12.1 2 9.056 4.86 8 7.5 7 10 7 12 7 13l-1.368 4.103a2 2 0 001.265 2.53L8 20v3a3 3 0 003 3h3l.72 2.163a1 1 0 001.146.664l8.215-1.643a1 1 0 00.795-1.113L24 19.5c3-3 4.1-8.5 2-12C24 4.167 21 2 16.5 2z" }),
        React.createElement("path", { fill: colorPair.light, stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M13 7c0 4 2 12 7 7s-2.833-7-7-7z" }),
        React.createElement("path", { stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M18 12l4 4" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgCognitiveDevelopmentDuotone);
MemoForwardRef.displayName = "CognitiveDevelopment";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=CognitiveDevelopmentDuotone.js.map