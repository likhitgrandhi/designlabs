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
const SvgPreliminaryReviewDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", d: "M4.404 8.972a4 4 0 014-4h13a4 4 0 014 4v16a4 4 0 01-4 4h-13a4 4 0 01-4-4v-16z" }),
        React.createElement("path", { fill: colorPair.light, fillRule: "evenodd", d: "M11 3a2 2 0 100 4h8a2 2 0 100-4h-8zm14.593 9.67L17.5 20.763V24h3.237l8.093-8.093a2.289 2.289 0 10-3.237-3.237z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M8 5.58h.568A2.501 2.501 0 0011 7.5h8c1.181 0 2.17-.819 2.432-1.92H22a3.5 3.5 0 013.5 3.5v3.006a2.82 2.82 0 00-.261.23l-8.093 8.093a.5.5 0 00-.146.354V24a.5.5 0 00.5.5h3.237a.5.5 0 00.354-.146l4.409-4.41v5.136a3.5 3.5 0 01-3.5 3.5H8a3.5 3.5 0 01-3.5-3.5v-16A3.5 3.5 0 018 5.58zm12.445-.984c-.005-.004-.006-.007-.003-.01A1.5 1.5 0 0019 3.5h-8a1.5 1.5 0 000 3h8a1.5 1.5 0 001.445-1.904zM22 4.58h-.535A2.5 2.5 0 0019 2.5h-8a2.5 2.5 0 00-2.465 2.08H8a4.5 4.5 0 00-4.5 4.5v16a4.5 4.5 0 004.5 4.5h14a4.5 4.5 0 004.5-4.5V19c0-.018 0-.036-.003-.053l2.686-2.686a2.789 2.789 0 00-2.683-4.67V9.08a4.5 4.5 0 00-4.5-4.5zm3.946 8.444a1.789 1.789 0 112.53 2.53l-1.265 1.265-2.53-2.53 1.265-1.265zm-1.972 1.972l2.53 2.53L20.53 23.5H18v-2.53l5.974-5.974zM10.56 23.5a.5.5 0 000 1h4a.5.5 0 100-1h-4z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgPreliminaryReviewDuotone);
MemoForwardRef.displayName = "PreliminaryReview";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PreliminaryReviewDuotone.js.map