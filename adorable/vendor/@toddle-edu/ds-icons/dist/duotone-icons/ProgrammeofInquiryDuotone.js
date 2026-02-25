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
const SvgProgrammeofInquiryDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", d: "M5 6a4 4 0 014-4h14a4 4 0 014 4v16a4 4 0 01-4 4H9a4 4 0 01-4-4V6z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M23 3H9a3 3 0 00-3 3v16a3 3 0 003 3h14a3 3 0 003-3V6a3 3 0 00-3-3zM5 22a4 4 0 003.86 3.998l-.845 3.38a.5.5 0 00.97.243l.905-3.62h12.22l.905 3.62a.5.5 0 10.97-.242l-.845-3.381A4 4 0 0027 22V6a4 4 0 00-4-4H9a4 4 0 00-4 4v16zm5.5-5a.5.5 0 100 1h11a.5.5 0 000-1h-11zm-.5-3.5a.5.5 0 01.5-.5h11a.5.5 0 010 1h-11a.5.5 0 01-.5-.5zm.5-4.5a.5.5 0 100 1h11a.5.5 0 000-1h-11z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgProgrammeofInquiryDuotone);
MemoForwardRef.displayName = "ProgrammeofInquiry";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ProgrammeofInquiryDuotone.js.map