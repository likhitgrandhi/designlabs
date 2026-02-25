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
const SvgSummativeAssessmentDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M19.354 11.56a.5.5 0 00-.708 0l-.439.44L20 13.793l.44-.44a.5.5 0 000-.707l-1.086-1.085zm-.061 2.94L17.5 12.707 12.707 17.5l1.793 1.793 4.793-4.793zm-1.354-3.646a1.5 1.5 0 012.122 0l1.085 1.085a1.5 1.5 0 010 2.122l-6.292 6.293a.5.5 0 01-.708 0l-2.5-2.5a.5.5 0 010-.708l6.293-6.292z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M12 17.5l-1.114 2.97a.5.5 0 00.644.644L14.5 20 12 17.5z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M11.894 17.011a.5.5 0 01.46.135l2.5 2.5a.5.5 0 01-.178.822l-2.97 1.114c-.804.301-1.59-.484-1.288-1.288l.468.176-.468-.175 1.114-2.97a.5.5 0 01.362-.314zm.301 1.392l-.84 2.243 2.242-.841-1.402-1.402z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M23 5H9a3 3 0 00-3 3v18a3 3 0 003 3h14a3 3 0 003-3V8a3 3 0 00-3-3zM9 4a4 4 0 00-4 4v18a4 4 0 004 4h14a4 4 0 004-4V8a4 4 0 00-4-4H9z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M10 24.5a.5.5 0 01.5-.5h11a.5.5 0 010 1h-11a.5.5 0 01-.5-.5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M10 4a2 2 0 012-2h8a2 2 0 012 2v1a2 2 0 01-2 2h-8a2 2 0 01-2-2V4z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M20 3h-8a1 1 0 00-1 1v1a1 1 0 001 1h8a1 1 0 001-1V4a1 1 0 00-1-1zm-8-1a2 2 0 00-2 2v1a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2h-8z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgSummativeAssessmentDuotone);
MemoForwardRef.displayName = "SummativeAssessment";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SummativeAssessmentDuotone.js.map