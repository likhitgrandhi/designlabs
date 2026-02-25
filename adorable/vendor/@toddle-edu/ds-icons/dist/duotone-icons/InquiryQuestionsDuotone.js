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
const SvgInquiryQuestionsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M3.5 6A2.5 2.5 0 016 3.5h20A2.5 2.5 0 0128.5 6v16a2.5 2.5 0 01-2.5 2.5h-5.98a.5.5 0 00-.409.213l-2.318 3.311a1.5 1.5 0 01-2.515-.088l-1.915-3.193a.5.5 0 00-.43-.243H6A2.5 2.5 0 013.5 22V6zM6 4.5A1.5 1.5 0 004.5 6v16A1.5 1.5 0 006 23.5h6.434a1.5 1.5 0 011.286.728l1.916 3.193a.5.5 0 00.838.03l2.318-3.311a1.5 1.5 0 011.229-.64H26a1.5 1.5 0 001.5-1.5V6A1.5 1.5 0 0026 4.5H6z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M17.91 9.34c-.425-.505-1.223-.929-2.818-.63-1.14.214-1.429 1.242-1.602 2.107a.5.5 0 11-.98-.196c.16-.801.538-2.545 2.398-2.894 1.852-.347 3.054.12 3.768.971.678.809.824 1.86.824 2.52 0 1.206-.618 1.955-1.23 2.5-.151.134-.304.258-.447.372l-.073.058c-.117.093-.224.179-.325.265-.249.211-.4.375-.478.53a4.518 4.518 0 00-.447 1.776.5.5 0 11-1 0c0-.393.11-1.34.553-2.224.173-.345.459-.619.725-.845.114-.096.235-.193.352-.286l.068-.055c.141-.113.277-.223.407-.339.513-.456.895-.956.895-1.751 0-.558-.13-1.33-.59-1.878z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M16.5 19.5a.5.5 0 11-1 0 .5.5 0 011 0z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M15 19.5a1 1 0 112 0 1 1 0 01-2 0z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgInquiryQuestionsDuotone);
MemoForwardRef.displayName = "InquiryQuestions";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=InquiryQuestionsDuotone.js.map