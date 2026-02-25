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
const SvgFeedbackDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M29.05 13.782a4 4 0 00-4-4h-11a4 4 0 00-4 4v6a4 4 0 004 4h9.172a2 2 0 011.415.586l4.414 4.414v-15z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M29.55 13.782a4.5 4.5 0 00-4.5-4.5h-11a4.5 4.5 0 00-4.5 4.5v6a4.5 4.5 0 004.5 4.5h9.172a1.5 1.5 0 011.061.44l4.414 4.414a.5.5 0 00.854-.354v-15zm-4.5-3.5a3.5 3.5 0 013.5 3.5v13.793l-3.56-3.56a2.5 2.5 0 00-1.768-.733h-9.171a3.5 3.5 0 01-3.5-3.5v-6a3.5 3.5 0 013.5-3.5h11z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M3 7a4 4 0 014-4h11a4 4 0 014 4v6a4 4 0 01-4 4H8.828a2 2 0 00-1.414.586L3 22V7z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M2.5 7A4.5 4.5 0 017 2.5h11A4.5 4.5 0 0122.5 7v6a4.5 4.5 0 01-4.5 4.5H8.828a1.5 1.5 0 00-1.06.44l-4.414 4.414A.5.5 0 012.5 22V7zM7 3.5A3.5 3.5 0 003.5 7v13.793l3.56-3.56a2.5 2.5 0 011.768-.733H18a3.5 3.5 0 003.5-3.5V7A3.5 3.5 0 0018 3.5H7z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgFeedbackDuotone);
MemoForwardRef.displayName = "Feedback";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=FeedbackDuotone.js.map