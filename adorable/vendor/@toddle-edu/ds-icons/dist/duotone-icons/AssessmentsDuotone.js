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
const SvgAssessmentsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M10 4a2 2 0 012-2h8a2 2 0 012 2v1a2 2 0 01-2 2h-8a2 2 0 01-2-2V4z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M20 3h-8a1 1 0 00-1 1v1a1 1 0 001 1h8a1 1 0 001-1V4a1 1 0 00-1-1zm-8-1a2 2 0 00-2 2H9a4 4 0 00-4 4v18a4 4 0 004 4h14a4 4 0 004-4V8a4 4 0 00-4-4h-1a2 2 0 00-2-2h-8zm10 3a2 2 0 01-2 2h-8a2 2 0 01-2-2H9a3 3 0 00-3 3v18a3 3 0 003 3h14a3 3 0 003-3V8a3 3 0 00-3-3h-1zm-11.5 7a.5.5 0 000 1h6a.5.5 0 000-1h-6zm-.5 5.5a.5.5 0 01.5-.5h6a.5.5 0 010 1h-6a.5.5 0 01-.5-.5zm0 5a.5.5 0 01.5-.5h6a.5.5 0 010 1h-6a.5.5 0 01-.5-.5zm12.354-1.854a.5.5 0 010 .708l-2 2a.5.5 0 01-.708 0l-1-1a.5.5 0 01.708-.708l.646.647 1.646-1.647a.5.5 0 01.708 0zm0-4.292a.5.5 0 00-.708-.708L20 17.293l-.646-.647a.5.5 0 00-.708.708l1 1a.5.5 0 00.708 0l2-2zm-2.5-5.708a.5.5 0 00-.708.708l.647.646-.647.646a.5.5 0 00.708.708l.646-.647.646.647a.5.5 0 00.708-.708L21.207 12l.647-.646a.5.5 0 00-.708-.708l-.646.647-.646-.647z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgAssessmentsDuotone);
MemoForwardRef.displayName = "Assessments";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=AssessmentsDuotone.js.map