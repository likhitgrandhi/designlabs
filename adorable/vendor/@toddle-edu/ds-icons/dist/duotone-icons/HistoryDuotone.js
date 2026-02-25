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
const SvgHistoryDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M24 23H10c1 0 3 .6 3 3s-2 3-3 3h14a3 3 0 000-6z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M7.5 7.5V26a2.5 2.5 0 002.5 2.5h.009a2.5 2.5 0 00-.009-5 .5.5 0 010-1h14V7a3.5 3.5 0 00-3.5-3.5H7.248c.188.355.252.73.252 1v3zm-2-4.952V2.5h15A4.5 4.5 0 0125 7v15.645a3.502 3.502 0 01-1 6.855H9.997A3.5 3.5 0 016.5 26V4.907C6.5 4.152 5.85 3.5 5 3.5s-1.5.652-1.5 1.409.65 1.41 1.5 1.41a.5.5 0 010 1c-1.359 0-2.5-1.058-2.5-2.41s1.141-2.41 2.5-2.41c.17 0 .338.018.5.05zM12.532 28.5c.568-.554.968-1.367.968-2.5s-.4-1.946-.968-2.5H24a2.5 2.5 0 010 5H12.532z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M23 5.598a3 3 0 015.195 3l-5.5 9.526-3.598.233-1.598-3.233 4.25-7.36 1.3.75-.425-2.266.375-.65z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M27.347 4.067a3.5 3.5 0 00-4.78 1.281l-.376.65a.5.5 0 00-.058.342l.224 1.197-.358-.207a.5.5 0 00-.683.183l-4.25 7.361a.5.5 0 00-.015.472l1.48 2.992-1.117 1.934a.5.5 0 00.866.5l1.117-1.934 3.33-.215a.5.5 0 00.401-.249l5.5-9.526a3.5 3.5 0 00-1.28-4.781zm-7.35 13.73l2.4-.154 5.365-9.295a2.5 2.5 0 10-4.33-2.5l-.282.49.39 2.083a.5.5 0 01-.742.525l-.866-.5-3.866 6.697 1.065 2.154 2.783-4.82a.5.5 0 11.866.5l-2.783 4.82zM11 18.5a.5.5 0 01.5-.5h4a.5.5 0 110 1h-4a.5.5 0 01-.5-.5zM11 14.5a.5.5 0 01.5-.5h3a.5.5 0 110 1h-3a.5.5 0 01-.5-.5zM11 10.5a.5.5 0 01.5-.5h5a.5.5 0 110 1h-5a.5.5 0 01-.5-.5z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgHistoryDuotone);
MemoForwardRef.displayName = "History";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=HistoryDuotone.js.map