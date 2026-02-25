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
const SvgThemeDescriptorInsightsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M3 7a4 4 0 014-4h18a4 4 0 014 4v2H3V7z" }),
        React.createElement("path", { fill: colorPair.dark, d: "M7.5 7a.5.5 0 100-1 .5.5 0 000 1zM10 6.5a.5.5 0 11-1 0 .5.5 0 011 0zM11.5 7a.5.5 0 100-1 .5.5 0 000 1zM9.5 13a.5.5 0 00-1 0v10a.5.5 0 001 0V13zM12.5 14a.5.5 0 01.5-.5h10a.5.5 0 010 1H13a.5.5 0 01-.5-.5zM13 17.5a.5.5 0 000 1h10a.5.5 0 000-1H13zM12.5 22a.5.5 0 01.5-.5h10a.5.5 0 010 1H13a.5.5 0 01-.5-.5z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M7 3a4 4 0 00-4 4v18a4 4 0 004 4h18a4 4 0 004-4V7a4 4 0 00-4-4H7zm18 1H7a3 3 0 00-3 3v1.5h24V7a3 3 0 00-3-3zM4 25V9.5h24V25a3 3 0 01-3 3H7a3 3 0 01-3-3z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgThemeDescriptorInsightsDuotone);
MemoForwardRef.displayName = "ThemeDescriptorInsights";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ThemeDescriptorInsightsDuotone.js.map