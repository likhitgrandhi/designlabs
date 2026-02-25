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
const SvgSpiralBookLinesDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", d: "M26 24V8a4 4 0 00-4-4H10a4 4 0 00-4 4v16a4 4 0 004 4h12a4 4 0 004-4z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M10 4.5A3.5 3.5 0 006.5 8v1.5H8a.5.5 0 010 1H6.5v3H8a.5.5 0 010 1H6.5v3H8a.5.5 0 010 1H6.5v3H8a.5.5 0 010 1H6.5V24a3.5 3.5 0 003.5 3.5h12a3.5 3.5 0 003.5-3.5V8A3.5 3.5 0 0022 4.5H10zm-4.5 6v3H4a.5.5 0 000 1h1.5v3H4a.5.5 0 000 1h1.5v3H4a.5.5 0 000 1h1.5V24a4.5 4.5 0 004.5 4.5h12a4.5 4.5 0 004.5-4.5V8A4.5 4.5 0 0022 3.5H10A4.5 4.5 0 005.5 8v1.5H4a.5.5 0 000 1h1.5zm6-.5a.5.5 0 01.5-.5h8a.5.5 0 010 1h-8a.5.5 0 01-.5-.5zm.5 3.5a.5.5 0 000 1h8a.5.5 0 000-1h-8z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgSpiralBookLinesDuotone);
MemoForwardRef.displayName = "SpiralBookLines";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SpiralBookLinesDuotone.js.map