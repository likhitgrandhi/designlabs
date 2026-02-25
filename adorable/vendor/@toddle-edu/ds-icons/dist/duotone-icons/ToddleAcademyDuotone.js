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
const SvgToddleAcademyDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M3 8a4 4 0 014-4h14a4 4 0 014 4v12a4 4 0 01-4 4H7a4 4 0 01-4-4V8z" }),
        React.createElement("path", { fill: "#fff", d: "M7 12a4 4 0 014-4h14a4 4 0 014 4v12a4 4 0 01-4 4H11a4 4 0 01-4-4V12z" }),
        React.createElement("path", { fill: colorPair.dark, d: "M16.85 14.702a.334.334 0 01.35.031l4 3a.334.334 0 010 .534l-4 3a.333.333 0 01-.533-.267v-6c0-.126.071-.242.184-.298z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M7 3.5A4.5 4.5 0 002.5 8v12a4.5 4.5 0 004.025 4.475A4.5 4.5 0 0011 28.5h14a4.5 4.5 0 004.5-4.5V12a4.5 4.5 0 00-4.025-4.475A4.5 4.5 0 0021 3.5H7zM6.5 12v11.465A3.5 3.5 0 013.5 20V8A3.5 3.5 0 017 4.5h14a3.5 3.5 0 013.465 3H11A4.5 4.5 0 006.5 12zM11 8.5A3.5 3.5 0 007.5 12v12a3.5 3.5 0 003.5 3.5h14a3.5 3.5 0 003.5-3.5V12A3.5 3.5 0 0025 8.5H11z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgToddleAcademyDuotone);
MemoForwardRef.displayName = "ToddleAcademy";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ToddleAcademyDuotone.js.map