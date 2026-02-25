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
const SvgSchoolVisitDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", fillRule: "evenodd", d: "M9.5 15.803v2.784l-5 5.979V30h23v-5.434l-5-5.979v-2.784L16 9.25l-6.5 6.553z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, fillRule: "evenodd", d: "M22 7.114L16 3v4.114h6zm-6 14.657c-1.105 0-2 .921-2 2.058V30h4v-6.171c0-1.137-.895-2.058-2-2.058z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M15.997 2.5a.49.49 0 00-.375.177.52.52 0 00-.122.337v6.205l-6.348 6.338a.521.521 0 00-.152.368v2.567l-4.878 5.775a.522.522 0 00-.122.337v4.869H2.5c-.276 0-.5.23-.5.513 0 .284.224.514.5.514h27c.276 0 .5-.23.5-.514a.507.507 0 00-.5-.514H28v-4.868a.522.522 0 00-.122-.337L23 18.492v-2.567a.521.521 0 00-.152-.368L16.5 9.219V7.638H22c.22 0 .415-.149.479-.365a.52.52 0 00-.202-.577L16.283 2.59A.489.489 0 0016 2.5h-.003zm-.049 7.704a.492.492 0 00.104 0L22 16.142v13.331h-3.5V23.82c0-1.419-1.12-2.569-2.5-2.569s-2.5 1.15-2.5 2.57v5.65H10V16.143l5.948-5.94zm4.4-3.594H16.5V3.974l3.849 2.636zM27 29.473h-4v-9.414l4 4.737v4.677zm-18 0v-9.414l-4 4.737v4.677h4zm7-7.193c-.828 0-1.5.69-1.5 1.541v5.651h3v-5.65c0-.852-.672-1.542-1.5-1.542z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgSchoolVisitDuotone);
MemoForwardRef.displayName = "SchoolVisit";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SchoolVisitDuotone.js.map