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
const SvgLeAndTeachingStrategiesDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M23 5H9a3 3 0 00-3 3v18a3 3 0 003 3h14a3 3 0 003-3V8a3 3 0 00-3-3zM9 4a4 4 0 00-4 4v18a4 4 0 004 4h14a4 4 0 004-4V8a4 4 0 00-4-4H9z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M10 4a2 2 0 012-2h8a2 2 0 012 2v1a2 2 0 01-2 2h-8a2 2 0 01-2-2V4z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M20 3h-8a1 1 0 00-1 1v1a1 1 0 001 1h8a1 1 0 001-1V4a1 1 0 00-1-1zm-8-1a2 2 0 00-2 2v1a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2h-8z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M15 22a2 2 0 11-4 0 2 2 0 014 0z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M19.146 11.146a.5.5 0 01.708 0l1.5 1.5a.5.5 0 01-.708.708L20 12.707V18h-6.5v2.063a2 2 0 11-1 0V17H19v-4.293l-.646.647a.5.5 0 01-.708-.708l1.5-1.5zm-7.5.5a.5.5 0 01.708 0l.646.647.646-.647a.5.5 0 01.708.708l-.647.646.647.646a.5.5 0 01-.708.708L13 13.707l-.646.647a.5.5 0 01-.708-.708l.647-.646-.647-.646a.5.5 0 010-.708zM19.293 22l-.647-.646a.5.5 0 01.708-.708l.646.647.646-.647a.5.5 0 01.708.708l-.647.646.647.646a.5.5 0 01-.708.708L20 22.707l-.646.647a.5.5 0 01-.708-.708l.647-.646zM13 23a1 1 0 100-2 1 1 0 000 2z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgLeAndTeachingStrategiesDuotone);
MemoForwardRef.displayName = "LeAndTeachingStrategies";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=LeAndTeachingStrategiesDuotone.js.map