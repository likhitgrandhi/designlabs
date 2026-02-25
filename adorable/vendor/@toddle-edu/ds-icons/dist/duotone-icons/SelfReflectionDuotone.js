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
const SvgSelfReflectionDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#F9F9F9", d: "M10 23a6 6 0 0112 0v6H10v-6z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16 16.5A6.5 6.5 0 009.5 23v6a.5.5 0 00.5.5h12a.5.5 0 00.5-.5v-6a6.5 6.5 0 00-6.5-6.5zM10.5 23a5.5 5.5 0 0111 0v5.5h-11V23zM20 11a4 4 0 11-8 0 4 4 0 018 0zm-1 0a3 3 0 11-6 0 3 3 0 016 0z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M8.457 16.322l-.16-2.658a.5.5 0 00-.749-.403l-.336.194a7.074 7.074 0 012.201-8.33l.37.638a.5.5 0 00.85.026L12.1 3.567a.5.5 0 00-.447-.775l-2.659.16a.5.5 0 00-.403.749l.318.55a8.074 8.074 0 00-2.57 9.708l-.854.493a.5.5 0 00-.025.85l2.222 1.468a.5.5 0 00.775-.448zM20.964 5.681L19.497 3.46a.5.5 0 01.447-.775l2.658.16a.5.5 0 01.403.749l-.493.854a8.074 8.074 0 012.629 9.692l.55.318a.5.5 0 01.026.85l-2.223 1.467a.5.5 0 01-.774-.447l.16-2.658a.5.5 0 01.748-.403l.64.37a7.074 7.074 0 00-2.26-8.317l-.194.337a.5.5 0 01-.85.025z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgSelfReflectionDuotone);
MemoForwardRef.displayName = "SelfReflection";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SelfReflectionDuotone.js.map