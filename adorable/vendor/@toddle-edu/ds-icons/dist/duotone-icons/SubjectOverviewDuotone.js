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
const SvgSubjectOverviewDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", d: "M6 6h16a4 4 0 014 4v16a4 4 0 01-4 4H10a4 4 0 01-4-4V6z" }),
        React.createElement("path", { fill: "#fff", d: "M16.654 3.599L6.5 6.5h14A3.017 3.017 0 0016.654 3.6z" }),
        React.createElement("path", { fill: colorPair.light, d: "M10 12c0-.736.597-1.333 1.333-1.333h9.334c.736 0 1.333.597 1.333 1.333v12c0 .736-.597 1.333-1.333 1.333h-9.334A1.333 1.333 0 0110 24V12z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M4.5 2a.5.5 0 010 1H3v1.5a.5.5 0 01-1 0v-2a.5.5 0 01.5-.5h2zm22.5.5a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v2a.5.5 0 11-1 0V3h-1.5a.5.5 0 01-.5-.5zm0 27a.5.5 0 00.5.5h2a.5.5 0 00.5-.5v-2a.5.5 0 10-1 0V29h-1.5a.5.5 0 00-.5.5zm-22 0a.5.5 0 01-.5.5h-2a.5.5 0 01-.5-.5v-2a.5.5 0 011 0V29h1.5a.5.5 0 01.5.5zM16.517 3.118L6.43 6h-.11a.32.32 0 00-.32.32V26a4 4 0 004 4h12a4 4 0 004-4V10a4 4 0 00-4-4h-1.035c-.291-2.07-2.366-3.477-4.448-2.882zM10.07 6h9.88a2.519 2.519 0 00-3.159-1.92L10.071 6zM22 7H7v19a3 3 0 003 3h12a3 3 0 003-3V10a3 3 0 00-3-3zm-10.667 4.667h9.334c.184 0 .333.149.333.333v12c0 .184-.15.334-.333.334h-9.334A.333.333 0 0111 24V12c0-.184.15-.333.333-.333zM10 12c0-.736.597-1.333 1.333-1.333h9.334c.736 0 1.333.597 1.333 1.333v12c0 .736-.597 1.334-1.333 1.334h-9.334A1.333 1.333 0 0110 24V12z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgSubjectOverviewDuotone);
MemoForwardRef.displayName = "SubjectOverview";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SubjectOverviewDuotone.js.map