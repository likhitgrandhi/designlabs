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
const SvgCivicsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M8 25a5 5 0 005-5H3a5 5 0 005 5zM24 21a5 5 0 005-5H19a5 5 0 005 5z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16.5 2.5a.5.5 0 10-1 0v3.485L3.38 9.015a.5.5 0 10.242.97l3.694-.924L4.126 20H3a5.002 5.002 0 0010 0h-1.125L8.592 8.742 15.5 7.015V29h-9a.5.5 0 000 1h19a.5.5 0 100-1h-9V6.765l6.815-1.703L20.125 16H19a5.002 5.002 0 0010 0h-1.125L24.592 4.742l3.03-.757a.5.5 0 10-.243-.97L16.5 5.735V2.5zM24 6.286L21.167 16h5.666L24 6.286zM20.126 17H27.874a4.002 4.002 0 01-7.748 0zM4.5 21h-.373a4.002 4.002 0 007.747 0H4.501zM8 10.286L10.834 20H5.167L8 10.286z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgCivicsDuotone);
MemoForwardRef.displayName = "Civics";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=CivicsDuotone.js.map