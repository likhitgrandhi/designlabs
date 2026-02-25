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
const SvgJournalDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M5 7.16C5 4.862 6.79 3 9 3h14c2.21 0 4 1.862 4 4.16v17.68c0 2.297-1.79 4.16-4 4.16H9c-2.21 0-4-1.863-4-4.16V7.16z" }),
        React.createElement("path", { fill: "#fff", d: "M5 7a4 4 0 014-4h14a4 4 0 014 4v10a6 6 0 01-6 6H5V7z" }),
        React.createElement("path", { fill: colorPair.dark, d: "M12 10.5a.5.5 0 000 1h8a.5.5 0 000-1h-8z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M27.5 7A4.5 4.5 0 0023 2.5H9A4.5 4.5 0 004.5 7v17.827c0 2.58 2.015 4.673 4.5 4.673h14c2.485 0 4.5-2.092 4.5-4.673V7zm-22 17.827V23.5H21a6.495 6.495 0 005.5-3.034v4.36c0 2.008-1.567 3.636-3.5 3.636H9c-1.933 0-3.5-1.628-3.5-3.635zm21-17.654V17a5.5 5.5 0 01-5.5 5.5H5.5V7.173c0-2.007 1.567-3.635 3.5-3.635h14c1.933 0 3.5 1.628 3.5 3.635z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgJournalDuotone);
MemoForwardRef.displayName = "Journal";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=JournalDuotone.js.map