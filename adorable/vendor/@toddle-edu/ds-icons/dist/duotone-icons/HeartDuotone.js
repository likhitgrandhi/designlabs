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
const SvgHeartDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M9.5 5.5a6 6 0 00-6 6c0 1.602.686 3.125 1.78 4.645 1.098 1.524 2.567 2.995 4.074 4.501 1.23 1.232 2.84 2.593 4.213 3.717.523.428 1.01.82 1.427 1.155l.367.296c.25.202.474.383.65.53a392.56 392.56 0 002.605-2.164c1.568-1.318 3.3-2.802 4.03-3.534 1.507-1.506 2.976-2.977 4.073-4.5 1.095-1.521 1.781-3.044 1.781-4.646a6 6 0 00-12 0 .5.5 0 01-1 0 6 6 0 00-6-6zM16 8.897A7.002 7.002 0 002.5 11.5c0 1.898.814 3.625 1.97 5.23 1.148 1.595 2.672 3.119 4.16 4.606l.016.018c1.27 1.268 2.91 2.657 4.287 3.783.527.431 1.018.826 1.436 1.162l.364.293c.498.402.813.66.913.762a.5.5 0 00.67.033l.24-.197a330.224 330.224 0 002.703-2.245c1.557-1.307 3.326-2.823 4.095-3.591l.017-.018c1.487-1.487 3.011-3.011 4.16-4.606 1.155-1.605 1.969-3.332 1.969-5.23A7 7 0 0016 8.897z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgHeartDuotone);
MemoForwardRef.displayName = "Heart";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=HeartDuotone.js.map