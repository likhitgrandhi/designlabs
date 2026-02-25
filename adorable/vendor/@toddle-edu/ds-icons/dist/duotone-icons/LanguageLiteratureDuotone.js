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
const SvgLanguageLiteratureDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M2.5 6.5a4 4 0 014-4h19a4 4 0 014 4v15a4 4 0 01-4 4h-7l-2.076 3.322a.5.5 0 01-.848 0l-1.782-2.852a1 1 0 00-.848-.47H6.5a4 4 0 01-4-4v-15z" }),
        React.createElement("path", { fill: colorPair.light, stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M16 9.5V22l1.321-.944a5 5 0 012.906-.931H23.5c.69 0 1.25-.56 1.25-1.25V8.25c0-.69-.56-1.25-1.25-1.25h-5A2.5 2.5 0 0016 9.5zM7.25 8.25v10.625c0 .69.56 1.25 1.25 1.25h3.273a5 5 0 012.906.931L16 22V9.5A2.5 2.5 0 0013.5 7h-5c-.69 0-1.25.56-1.25 1.25z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgLanguageLiteratureDuotone);
MemoForwardRef.displayName = "LanguageLiterature";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=LanguageLiteratureDuotone.js.map