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
const SvgAtLsAcrossSubjectsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", d: "M6 6.64A.64.64 0 016.64 6H22a4 4 0 014 4v16a4 4 0 01-4 4H10a4 4 0 01-4-4V6.64z" }),
        React.createElement("path", { fill: colorPair.light, d: "M20 15a4 4 0 11-8 0 4 4 0 018 0z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M4.5 2a.5.5 0 010 1H3v1.5a.5.5 0 01-1 0v-2a.5.5 0 01.5-.5h2zm22.5.5a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v2a.5.5 0 01-1 0V3h-1.5a.5.5 0 01-.5-.5zm0 27a.5.5 0 00.5.5h2a.5.5 0 00.5-.5v-2a.5.5 0 10-1 0V29h-1.5a.5.5 0 00-.5.5zm-22 0a.5.5 0 01-.5.5h-2a.5.5 0 01-.5-.5v-2a.5.5 0 111 0V29h1.5a.5.5 0 01.5.5zM7 7h15a3 3 0 013 3v16a3 3 0 01-3 3H10a3 3 0 01-3-3V7zm-1-.68A.32.32 0 016.32 6h.11l10.087-2.882C18.6 2.523 20.674 3.93 20.965 6H22a4 4 0 014 4v16a4 4 0 01-4 4H10a4 4 0 01-4-4V6.32zm6 15.18a.5.5 0 01.5-.5h7a.5.5 0 110 1h-7a.5.5 0 01-.5-.5zm.5 2.5a.5.5 0 100 1h7a.5.5 0 100-1h-7zm3.5-6a3 3 0 100-6 3 3 0 000 6zm0 1a4 4 0 100-8 4 4 0 000 8zm.791-14.92A2.519 2.519 0 0119.951 6H10.07l6.721-1.92z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgAtLsAcrossSubjectsDuotone);
MemoForwardRef.displayName = "AtLsAcrossSubjects";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=AtLsAcrossSubjectsDuotone.js.map