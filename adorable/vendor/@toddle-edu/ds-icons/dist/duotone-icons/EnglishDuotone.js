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
const SvgEnglishDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M3 7a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4V7z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M7 4h18a3 3 0 013 3v18a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3zM3 7a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4V7zm19.016 13.092c-.275 0-.504-.104-.847-.585l-4.147-5.796h-.023v5.74c0 .537-.378.64-.561.64-.195 0-.573-.103-.573-.64v-6.805c0-.71.481-.848.722-.848.263 0 .504.104.847.585l4.147 5.75h.023V12.44c0-.538.378-.641.573-.641.183 0 .56.103.56.641v6.804c0 .71-.48.848-.72.848zm-7.979-4.296c0 .15-.069.493-.55.493H10.12v2.703h3.78c.48 0 .55.344.55.504 0 .16-.07.504-.55.504H9.66c-.458 0-.675-.218-.675-.676v-6.758c0-.458.217-.676.675-.676h4.055c.493 0 .562.344.562.504 0 .15-.07.493-.562.493H10.12v2.428h3.367c.481 0 .55.332.55.481z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgEnglishDuotone);
MemoForwardRef.displayName = "English";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=EnglishDuotone.js.map