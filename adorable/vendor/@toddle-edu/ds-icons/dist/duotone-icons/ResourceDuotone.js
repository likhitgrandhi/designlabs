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
const SvgResourceDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#F9F9F9", d: "M5 10h22v14a4 4 0 01-4 4H9a4 4 0 01-4-4V10z" }),
        React.createElement("path", { fill: colorPair.dark, d: "M11.5 14a.5.5 0 000 1h9a.5.5 0 000-1h-9z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M5 3.5A2.5 2.5 0 002.5 6v2a2.5 2.5 0 002 2.45V24A4.5 4.5 0 009 28.5h14a4.5 4.5 0 004.5-4.5V10.45a2.5 2.5 0 002-2.45V6A2.5 2.5 0 0027 3.5H5zm21.5 7h-21V24A3.5 3.5 0 009 27.5h14a3.5 3.5 0 003.5-3.5V10.5zm.5-1A1.5 1.5 0 0028.5 8V6A1.5 1.5 0 0027 4.5H5A1.5 1.5 0 003.5 6v2A1.5 1.5 0 005 9.5h22z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgResourceDuotone);
MemoForwardRef.displayName = "Resource";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ResourceDuotone.js.map