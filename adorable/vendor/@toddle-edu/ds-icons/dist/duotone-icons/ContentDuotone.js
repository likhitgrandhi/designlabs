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
const SvgContentDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M21 8V4a.56.56 0 01.982-.366l4.536 5.232A.685.685 0 0126 10h-3a2 2 0 01-2-2z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M6 7v18a3 3 0 003 3h14a3 3 0 003-3V10.233a1 1 0 00-.027-.233H23a2 2 0 01-2-2V4.096A1 1 0 0020.572 4H9a3 3 0 00-3 3zm19.267 2l-1.778-2.1L22 5.18V8a1 1 0 001 1h2.267zM27 10.233a2 2 0 00-.345-1.123.688.688 0 00-.137-.244l-2.27-2.617-2.149-2.54A2 2 0 0020.572 3H9a4 4 0 00-4 4v18a4 4 0 004 4h14a4 4 0 004-4V10.233zM10.5 22.64a.5.5 0 000 1h11a.5.5 0 000-1h-11zm-.5-3.5a.5.5 0 01.5-.5h11a.5.5 0 010 1h-11a.5.5 0 01-.5-.5zm.5-4.5a.5.5 0 000 1h11a.5.5 0 000-1h-11z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgContentDuotone);
MemoForwardRef.displayName = "Content";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ContentDuotone.js.map