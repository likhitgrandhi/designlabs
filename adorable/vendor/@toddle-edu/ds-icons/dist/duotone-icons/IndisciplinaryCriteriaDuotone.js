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
const SvgIndisciplinaryCriteriaDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, fillRule: "evenodd", d: "M16 10a4 4 0 100-8 4 4 0 000 8zM6 30a4 4 0 100-8 4 4 0 000 8zm14-4a4 4 0 11-8 0 4 4 0 018 0zm6 4a4 4 0 100-8 4 4 0 000 8z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M19 6a3 3 0 11-6 0 3 3 0 016 0zm1 0a4 4 0 11-8 0 4 4 0 018 0zM9 26a3 3 0 11-6 0 3 3 0 016 0zm1 0a4 4 0 11-8 0 4 4 0 018 0zm6 3a3 3 0 100-6 3 3 0 000 6zm0 1a4 4 0 100-8 4 4 0 000 8zm13-4a3 3 0 11-6 0 3 3 0 016 0zm1 0a4 4 0 11-8 0 4 4 0 018 0zM5.5 16a.5.5 0 01.5-.5h9.5v-4a.5.5 0 011 0v4H26a.5.5 0 01.5.5v4a.5.5 0 01-1 0v-3.5h-9V20a.5.5 0 01-1 0v-3.5h-9V20a.5.5 0 01-1 0v-4z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgIndisciplinaryCriteriaDuotone);
MemoForwardRef.displayName = "IndisciplinaryCriteria";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=IndisciplinaryCriteriaDuotone.js.map