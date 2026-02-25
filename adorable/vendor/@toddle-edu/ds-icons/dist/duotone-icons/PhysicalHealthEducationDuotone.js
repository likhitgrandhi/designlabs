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
const SvgPhysicalHealthEducationDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", strokeMiterlimit: 10, d: "M16 29c7.18 0 13-5.82 13-13S23.18 3 16 3 3 8.82 3 16s5.82 13 13 13z" }),
        React.createElement("path", { stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", strokeMiterlimit: 10, d: "M15.588 3.022l.823 25.956M3.021 16.412l25.957-.823M24.493 25.837a8.673 8.673 0 00-8.081-5.525 8.643 8.643 0 00-8.256 6.045M7.506 6.163a8.673 8.673 0 008.082 5.525 8.643 8.643 0 008.255-6.045" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgPhysicalHealthEducationDuotone);
MemoForwardRef.displayName = "PhysicalHealthEducation";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PhysicalHealthEducationDuotone.js.map