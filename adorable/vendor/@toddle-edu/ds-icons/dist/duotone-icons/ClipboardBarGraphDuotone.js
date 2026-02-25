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
const SvgClipboardBarGraphDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#F9F9F9", d: "M27 25V9a4 4 0 00-4-4H9a4 4 0 00-4 4v16a4 4 0 004 4h14a4 4 0 004-4z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M9 5.5A3.5 3.5 0 005.5 9v16A3.5 3.5 0 009 28.5h14a3.5 3.5 0 003.5-3.5V9A3.5 3.5 0 0023 5.5H9zM4.5 9A4.5 4.5 0 019 4.5h14A4.5 4.5 0 0127.5 9v16a4.5 4.5 0 01-4.5 4.5H9A4.5 4.5 0 014.5 25V9z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M10 5a2 2 0 012-2h8a2 2 0 110 4h-8a2 2 0 01-2-2z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M9.5 5A2.5 2.5 0 0112 2.5h8a2.5 2.5 0 010 5h-8A2.5 2.5 0 019.5 5zm12 0A1.5 1.5 0 0020 3.5h-8a1.5 1.5 0 000 3h8A1.5 1.5 0 0021.5 5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M20.5 12.5a.5.5 0 00-1 0v10a.5.5 0 001 0v-10zM16 14a.5.5 0 01.5.5v8a.5.5 0 01-1 0v-8a.5.5 0 01.5-.5zM12 16a.5.5 0 01.5.5v6a.5.5 0 01-1 0v-6a.5.5 0 01.5-.5z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgClipboardBarGraphDuotone);
MemoForwardRef.displayName = "ClipboardBarGraph";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ClipboardBarGraphDuotone.js.map