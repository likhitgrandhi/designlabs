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
const SvgSelfAssessmentDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#F9F9F9", d: "M27 3a2 2 0 012 2v10l-2.183-2.183a2 2 0 00-1.415-.586H19a2 2 0 01-2-2V5a2 2 0 012-2h8zM5 17a2 2 0 00-2 2v10l2.183-2.183a2 2 0 011.415-.586H13a2 2 0 002-2V19a2 2 0 00-2-2H5z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M5 16.5A2.5 2.5 0 002.5 19v10a.5.5 0 00.854.354l2.183-2.184a1.5 1.5 0 011.06-.44H13a2.5 2.5 0 002.5-2.5V19a2.5 2.5 0 00-2.5-2.5H5zM3.5 19A1.5 1.5 0 015 17.5h8a1.5 1.5 0 011.5 1.5v5.23a1.5 1.5 0 01-1.5 1.5H6.598a2.5 2.5 0 00-1.768.733l-1.33 1.33V19zM27 2.5A2.5 2.5 0 0129.5 5v10a.5.5 0 01-.854.354l-2.183-2.184a1.5 1.5 0 00-1.06-.44H19a2.5 2.5 0 01-2.5-2.5V5A2.5 2.5 0 0119 2.5h8zM28.5 5A1.5 1.5 0 0027 3.5h-8A1.5 1.5 0 0017.5 5v5.23a1.5 1.5 0 001.5 1.5h6.402a2.5 2.5 0 011.768.733l1.33 1.33V5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M4.725 13.998l1.19-2.382a.5.5 0 00-.446-.723h-.39a7.074 7.074 0 016.073-6.115v.738a.5.5 0 00.724.448l2.382-1.191a.5.5 0 000-.895l-2.382-1.19a.5.5 0 00-.724.446v.636a8.074 8.074 0 00-7.08 7.123h-.985a.5.5 0 00-.448.723l1.191 2.382a.5.5 0 00.895 0zM25.968 20.709l1.19-2.382a.5.5 0 01.895 0l1.191 2.382a.5.5 0 01-.447.724h-.986a8.074 8.074 0 01-7.08 7.122v.636a.5.5 0 01-.723.447l-2.382-1.191a.5.5 0 010-.895l2.382-1.19a.5.5 0 01.724.447v.738a7.074 7.074 0 006.072-6.114h-.389a.5.5 0 01-.447-.724z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgSelfAssessmentDuotone);
MemoForwardRef.displayName = "SelfAssessment";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SelfAssessmentDuotone.js.map