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
const SvgSubjectGenericDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M16.668 13V5.667h4V13l-2-1.833-2 1.833z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16.792 3.08A2.519 2.519 0 0119.952 5H10.07l6.721-1.92zM20.966 5c-.291-2.07-2.365-3.477-4.449-2.882L6.431 5H6v21a4 4 0 004 4h12a4 4 0 004-4V9a4 4 0 00-4-4h-1.035zm1.035 1h-.833v7a.5.5 0 01-.838.369l-1.662-1.524-1.662 1.524a.5.5 0 01-.838-.369V6H7v20a3 3 0 003 3h12a3 3 0 003-3V9a3 3 0 00-3-3zm-4.833.167v5.697l1.162-1.066a.5.5 0 01.676 0l1.162 1.066V6.167h-3zM11 20.5a.5.5 0 01.5-.5h9a.5.5 0 110 1h-9a.5.5 0 01-.5-.5zm.5 3.5a.5.5 0 100 1h9a.5.5 0 100-1h-9z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgSubjectGenericDuotone);
MemoForwardRef.displayName = "SubjectGeneric";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SubjectGenericDuotone.js.map