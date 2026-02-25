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
const SvgStatementOfInquiryDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M6 7v18a3 3 0 003 3h14a3 3 0 003-3V10.233a1 1 0 00-.237-.646l-4.427-5.233A1 1 0 0020.572 4H9a3 3 0 00-3 3zm3-4a4 4 0 00-4 4v18a4 4 0 004 4h14a4 4 0 004-4V10.233a2 2 0 00-.473-1.292l-4.428-5.233A2 2 0 0020.572 3H9z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M21 8V4a.56.56 0 01.982-.366l4.536 5.232A.685.685 0 0126 10h-3a2 2 0 01-2-2z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M22 5.18V8a1 1 0 001 1h2.31L22 5.18zM21 4v4a2 2 0 002 2h3c.587 0 .902-.69.518-1.134l-4.536-5.232A.56.56 0 0021 4zM17.91 12.34c-.425-.505-1.223-.929-2.818-.63-1.14.214-1.429 1.242-1.602 2.107a.5.5 0 11-.98-.196c.16-.801.538-2.545 2.398-2.894 1.852-.347 3.054.12 3.768.971.678.809.824 1.86.824 2.52 0 1.206-.618 1.955-1.23 2.5-.151.134-.304.258-.447.372l-.073.058c-.117.093-.224.179-.325.265-.249.211-.4.375-.478.53a4.518 4.518 0 00-.447 1.776.5.5 0 11-1 0c0-.393.11-1.34.553-2.224.173-.345.459-.619.725-.845.114-.096.235-.193.352-.286l.068-.055c.141-.113.277-.223.407-.339.513-.456.895-.956.895-1.751 0-.558-.13-1.33-.59-1.878z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M16.5 22.5a.5.5 0 11-1 0 .5.5 0 011 0z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M15 22.5a1 1 0 112 0 1 1 0 01-2 0z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgStatementOfInquiryDuotone);
MemoForwardRef.displayName = "StatementOfInquiry";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=StatementOfInquiryDuotone.js.map