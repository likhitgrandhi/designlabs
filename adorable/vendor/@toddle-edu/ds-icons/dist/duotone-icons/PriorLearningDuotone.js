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
const SvgPriorLearningDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#F9F9F9", d: "M9 14A5 5 0 109 4a5 5 0 000 10zM23 14a5 5 0 100-10 5 5 0 000 10zM14 23a5 5 0 11-10 0 5 5 0 0110 0zM23 28a5 5 0 100-10 5 5 0 000 10z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M13.18 5.426a5.5 5.5 0 10.586.828l1.073-1.072a.5.5 0 10-.707-.707l-.951.95zM9 4.5a4.5 4.5 0 104.028 2.492L9.182 10.84a.5.5 0 01-.707 0L5.646 8.01a.5.5 0 11.707-.707l2.475 2.475 3.643-3.642A4.49 4.49 0 009 4.5zM17.5 9a5.5 5.5 0 1111 0 5.5 5.5 0 01-11 0zM23 4.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9zM9 17.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM4.5 23a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM17.5 23a5.5 5.5 0 1111 0 5.5 5.5 0 01-11 0zm5.5-4.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgPriorLearningDuotone);
MemoForwardRef.displayName = "PriorLearning";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PriorLearningDuotone.js.map