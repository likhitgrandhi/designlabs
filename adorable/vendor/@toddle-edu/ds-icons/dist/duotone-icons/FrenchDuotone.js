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
const SvgFrenchDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M3 7a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4V7z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M7 4h18a3 3 0 013 3v18a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3zM3 7a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4V7zm11.338 9.58h-3.219v3.07c0 .539-.378.642-.561.642-.195 0-.573-.103-.573-.642v-6.884c0-.458.218-.676.676-.676h3.917c.493 0 .562.344.562.504 0 .15-.07.493-.562.493H11.12v2.52h3.219c.48 0 .55.343.55.48 0 .15-.07.493-.55.493zm4.677-3.528H17.63v2.59h1.306c1.065 0 1.902-.333 1.902-1.307 0-.973-.837-1.283-1.822-1.283zm2.463 7.24c-.16 0-.355-.069-.504-.31l-2.13-3.39h-1.215v3.058c0 .539-.378.642-.561.642-.195 0-.573-.103-.573-.642v-6.884c0-.458.218-.676.676-.676h1.924c1.57 0 2.887.596 2.887 2.245 0 1.192-.802 1.948-1.959 2.142l1.902 2.864c.103.16.126.286.126.39 0 .32-.23.56-.573.56z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgFrenchDuotone);
MemoForwardRef.displayName = "French";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=FrenchDuotone.js.map