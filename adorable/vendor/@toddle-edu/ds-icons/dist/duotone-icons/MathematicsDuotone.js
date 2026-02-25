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
const SvgMathematicsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M16 3.52h9.28a3.2 3.2 0 013.2 3.2V16H16V3.52zM15.68 28.8H6.4a3.2 3.2 0 01-3.2-3.2v-9.28h12.48V28.8z" }),
        React.createElement("rect", { width: 25, height: 25, x: 3.5, y: 3.5, stroke: colorPair.dark, rx: 3.5 }),
        React.createElement("path", { stroke: colorPair.dark, d: "M16 3.5v25M3.5 16h25" }),
        React.createElement("path", { stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M7 10h6M7.879 19.879l4.242 4.242M19 10h6M19 22h6M10 7v6M12.121 19.879L7.878 24.12M22 24.5v.5M22 19v.5" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgMathematicsDuotone);
MemoForwardRef.displayName = "Mathematics";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=MathematicsDuotone.js.map