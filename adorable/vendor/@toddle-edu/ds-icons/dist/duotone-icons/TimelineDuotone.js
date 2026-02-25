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
const SvgTimelineDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, d: "M6.5 9a.5.5 0 01.5-.5h1.585A1.5 1.5 0 0110 7.5h8a1.5 1.5 0 011.415 1H25a.5.5 0 010 1h-5.585a1.5 1.5 0 01-1.415 1h-8a1.5 1.5 0 01-1.415-1H7a.5.5 0 01-.5-.5zM7 15.5a.5.5 0 000 1h3.585a1.5 1.5 0 001.415 1h10a1.5 1.5 0 001.415-1H25a.5.5 0 000-1h-1.585a1.5 1.5 0 00-1.415-1H12a1.5 1.5 0 00-1.415 1H7zM7 22.5a.5.5 0 000 1h1.585a1.5 1.5 0 001.415 1h6a1.5 1.5 0 001.415-1H25a.5.5 0 000-1h-7.585a1.5 1.5 0 00-1.415-1h-6a1.5 1.5 0 00-1.415 1H7z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M7 3a4 4 0 00-4 4v18a4 4 0 004 4h18a4 4 0 004-4V7a4 4 0 00-4-4H7zm18 1H7a3 3 0 00-3 3v18a3 3 0 003 3h18a3 3 0 003-3V7a3 3 0 00-3-3z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M9.5 9a.5.5 0 01.5-.5h8a.5.5 0 010 1h-8a.5.5 0 01-.5-.5zM11.5 16a.5.5 0 01.5-.5h10a.5.5 0 010 1H12a.5.5 0 01-.5-.5zM10 22.479a.5.5 0 100 1h6a.5.5 0 000-1h-6z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgTimelineDuotone);
MemoForwardRef.displayName = "Timeline";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=TimelineDuotone.js.map