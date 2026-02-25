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
const SvgFormativeAssessmentDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M23 5H9a3 3 0 00-3 3v18a3 3 0 003 3h14a3 3 0 003-3V8a3 3 0 00-3-3zM9 4a4 4 0 00-4 4v18a4 4 0 004 4h14a4 4 0 004-4V8a4 4 0 00-4-4H9z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M20.5 18.001c0-2.544-2.046-4.569-4.486-4.5l-.014.001a4.484 4.484 0 00-4.5 4.499A4.484 4.484 0 0016 22.5c2.463 0 4.5-1.968 4.5-4.499zm-4.507-5.499c3.026-.082 5.507 2.421 5.507 5.499A5.484 5.484 0 0116 23.5a5.484 5.484 0 01-5.5-5.499c0-3.09 2.49-5.495 5.493-5.499z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M22.358 13.65a.5.5 0 01-.009.708l-5.026 4.91a1.5 1.5 0 01-2.109-.012l-1.301-1.3a.5.5 0 11.707-.708l1.301 1.301a.5.5 0 00.703.004l5.027-4.91a.5.5 0 01.707.008z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M10 4a2 2 0 012-2h8a2 2 0 012 2v1a2 2 0 01-2 2h-8a2 2 0 01-2-2V4z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M20 3h-8a1 1 0 00-1 1v1a1 1 0 001 1h8a1 1 0 001-1V4a1 1 0 00-1-1zm-8-1a2 2 0 00-2 2v1a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2h-8z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgFormativeAssessmentDuotone);
MemoForwardRef.displayName = "FormativeAssessment";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=FormativeAssessmentDuotone.js.map