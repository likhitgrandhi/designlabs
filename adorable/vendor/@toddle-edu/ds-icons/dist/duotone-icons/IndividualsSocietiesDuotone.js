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
const SvgIndividualsSocietiesDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("circle", { cx: 16, cy: 16, r: 11.5, stroke: colorPair.dark }),
        React.createElement("circle", { cx: 16, cy: 16, r: 3.5, fill: "#fff", stroke: colorPair.dark }),
        React.createElement("circle", { cx: 16, cy: 5, r: 2.5, fill: colorPair.light, stroke: colorPair.dark }),
        React.createElement("circle", { cx: 27, cy: 16, r: 2.5, fill: colorPair.light, stroke: colorPair.dark, transform: "rotate(90 27 16)" }),
        React.createElement("circle", { cx: 16, cy: 27, r: 2.5, fill: colorPair.light, stroke: colorPair.dark }),
        React.createElement("circle", { cx: 5, cy: 16, r: 2.5, fill: colorPair.light, stroke: colorPair.dark, transform: "rotate(90 5 16)" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgIndividualsSocietiesDuotone);
MemoForwardRef.displayName = "IndividualsSocieties";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=IndividualsSocietiesDuotone.js.map