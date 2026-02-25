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
const SvgKoreanDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M3 7a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4V7z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M7 4h18a3 3 0 013 3v18a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3zM3 7a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4V7zm17.086 5c2.474 0 4.307 1.718 4.307 4.25 0 2.497-1.833 4.272-4.307 4.272-2.463 0-4.284-1.775-4.284-4.272 0-2.532 1.821-4.25 4.284-4.25zm0 7.503c1.879 0 3.07-1.444 3.07-3.253 0-1.776-1.18-3.253-3.07-3.253-1.867 0-3.058 1.477-3.058 3.253 0 1.81 1.202 3.253 3.058 3.253zm-8.658-3.585l3.562 3.436c.195.195.23.344.23.492a.557.557 0 01-.574.562.71.71 0 01-.492-.24l-3.998-4.044h-.023v3.642c0 .539-.378.642-.56.642-.196 0-.574-.103-.574-.642v-7.01c0-.538.378-.641.573-.641.183 0 .561.103.561.641v3.024h.023l3.803-3.448c.183-.16.344-.217.47-.217.31 0 .538.217.538.504a.6.6 0 01-.24.48l-3.3 2.819z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgKoreanDuotone);
MemoForwardRef.displayName = "Korean";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=KoreanDuotone.js.map