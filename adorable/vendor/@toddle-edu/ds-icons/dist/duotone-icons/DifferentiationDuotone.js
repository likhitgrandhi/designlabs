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
const SvgDifferentiationDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, fillRule: "evenodd", d: "M16 8a3 3 0 100-6 3 3 0 000 6zm8 8a3 3 0 106 0 3 3 0 00-6 0zm-5 11a3 3 0 11-6 0 3 3 0 016 0zM2 16a3 3 0 106 0 3 3 0 00-6 0z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16 7a2 2 0 100-4 2 2 0 000 4zm3-2a3 3 0 01-2.5 2.959V12H18c.37 0 .718.101 1.016.277l2.317-2.317a3 3 0 11.707.707l-2.317 2.317c.176.298.277.645.277 1.016v1.5h4.041a3 3 0 110 1H20V18c0 .37-.101.718-.277 1.016l2.317 2.317a3 3 0 11-.707.707l-2.317-2.317A1.991 1.991 0 0118 20h-1.5v4.041a3 3 0 11-1 0V20H14c-.37 0-.718-.101-1.016-.277l-2.317 2.317a3.001 3.001 0 11-.707-.707l2.317-2.317A1.991 1.991 0 0112 18v-1.5H7.959a3 3 0 110-1H12V14c0-.37.101-.718.277-1.016L9.96 10.667a3.001 3.001 0 11.707-.707l2.317 2.317A1.991 1.991 0 0114 12h1.5V7.959A3 3 0 1119 5zm6 11a2 2 0 104 0 2 2 0 00-4 0zM14 27a2 2 0 114 0 2 2 0 01-4 0zM7 16a2 2 0 10-4 0 2 2 0 004 0zm15.378-6.35a2 2 0 10-.027-.027l.027.026zM9.636 6.806a2 2 0 11-2.828 2.829 2 2 0 012.828-2.829zM6.808 25.193a2 2 0 102.828-2.83 2 2 0 00-2.828 2.83zm18.384-2.829a2 2 0 11-2.828 2.829 2 2 0 012.828-2.829zM14 13h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4a1 1 0 011-1z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgDifferentiationDuotone);
MemoForwardRef.displayName = "Differentiation";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=DifferentiationDuotone.js.map