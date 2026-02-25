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
const SvgBriefcaseDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M3 12a5 5 0 015-5h16a5 5 0 015 5v12a5 5 0 01-5 5H8a5 5 0 01-5-5V12z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M24 8H8a4 4 0 00-4 4v12a4 4 0 004 4h16a4 4 0 004-4V12a4 4 0 00-4-4zM8 7a5 5 0 00-5 5v12a5 5 0 005 5h16a5 5 0 005-5V12a5 5 0 00-5-5H8z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M3 12a5 5 0 015-5h16a5 5 0 015 5v1a5 5 0 01-5 5H8a5 5 0 01-5-5v-1z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M24 8H8a4 4 0 00-4 4v1a4 4 0 004 4h16a4 4 0 004-4v-1a4 4 0 00-4-4zM8 7a5 5 0 00-5 5v1a5 5 0 005 5h16a5 5 0 005-5v-1a5 5 0 00-5-5H8z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M18.5 13a.5.5 0 01-.5.5h-4a.5.5 0 010-1h4a.5.5 0 01.5.5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M20 4h-8a2 2 0 00-2 2v1.493h12V6a2 2 0 00-2-2z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M9.5 6A2.5 2.5 0 0112 3.5h8A2.5 2.5 0 0122.5 6v1.493a.5.5 0 01-.5.5H10a.5.5 0 01-.5-.5V6zM12 4.5A1.5 1.5 0 0010.5 6v.993h11V6A1.5 1.5 0 0020 4.5h-8z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgBriefcaseDuotone);
MemoForwardRef.displayName = "Briefcase";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=BriefcaseDuotone.js.map