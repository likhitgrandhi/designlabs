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
const SvgMathsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, fillRule: "evenodd", d: "M14 28V10.93c0-.954 1.208-1.367 1.79-.612l13.964 18.07A1 1 0 0128.963 30H15.999a2 2 0 01-2-2zm4.181-3.273v-3.92c0-.261.331-.373.49-.166l2.994 3.92c.137.18.01.439-.217.439h-2.994a.273.273 0 01-.273-.273z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M5 4h5a1 1 0 011 1v23a1 1 0 01-1 1H5a1 1 0 01-1-1v-3h4a.5.5 0 100-1H4v-4h4a.5.5 0 000-1H4v-4h4a.5.5 0 000-1H4v-4h4a.5.5 0 100-1H4V5a1 1 0 011-1zM3 5a2 2 0 012-2h5a2 2 0 012 2v23a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm19.46 18.955l-2.994-3.921c-.74-.968-2.285-.445-2.285.772v3.921c0 .703.57 1.273 1.273 1.273h2.994c1.054 0 1.652-1.208 1.012-2.045zM15 28V10.93L28.963 29H16a1 1 0 01-1-1zm3.181-3.273c0 .15.123.273.273.273h2.994a.273.273 0 00.217-.438l-2.994-3.921a.273.273 0 00-.49.165v3.921zM14 28V10.93c0-.954 1.208-1.367 1.79-.612l13.964 18.07a1 1 0 01-.79 1.612H16a2 2 0 01-2-2z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgMathsDuotone);
MemoForwardRef.displayName = "Maths";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=MathsDuotone.js.map