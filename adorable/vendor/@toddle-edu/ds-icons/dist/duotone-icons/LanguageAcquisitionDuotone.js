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
const SvgLanguageAcquisitionDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M2.5 6.5a4 4 0 014-4h19a4 4 0 014 4v15a4 4 0 01-4 4h-7l-2.076 3.322a.5.5 0 01-.848 0l-1.782-2.852a1 1 0 00-.848-.47H6.5a4 4 0 01-4-4v-15z" }),
        React.createElement("path", { fill: colorPair.light, stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", strokeMiterlimit: 10, d: "M16 22.9A8.45 8.45 0 1016 6a8.45 8.45 0 000 16.9z" }),
        React.createElement("path", { fill: colorPair.light, stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", strokeMiterlimit: 10, d: "M16 22.9c1.867 0 3.38-3.783 3.38-8.45S17.867 6 16 6c-1.866 0-3.38 3.783-3.38 8.45S14.134 22.9 16 22.9z" }),
        React.createElement("path", { stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", strokeMiterlimit: 10, d: "M8.757 10.889h14.486M23.243 18.132H8.757" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgLanguageAcquisitionDuotone);
MemoForwardRef.displayName = "LanguageAcquisition";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=LanguageAcquisitionDuotone.js.map