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
const SvgHorizontalViewKcDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", fillRule: "evenodd", d: "M19 5.5c0 .69-.233 1.326-.625 1.833h4.292a2 2 0 012 2v4.292a3 3 0 110 4.75v4.292a2 2 0 01-2 2h-4.292a3 3 0 11-4.75 0H9.333a2 2 0 01-2-2v-4.292a3 3 0 110-4.75V9.333a2 2 0 012-2h4.292A3 3 0 1119 5.5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M12.5 5.5a3.5 3.5 0 116.737 1.333h3.43a2.5 2.5 0 012.5 2.5v3.43a3.5 3.5 0 110 6.474v3.43a2.5 2.5 0 01-2.5 2.5h-3.43a3.5 3.5 0 11-6.474 0h-3.43a2.5 2.5 0 01-2.5-2.5v-3.43a3.5 3.5 0 110-6.474v-3.43a2.5 2.5 0 012.5-2.5h3.43A3.49 3.49 0 0112.5 5.5zM16 3a2.5 2.5 0 00-1.98 4.028.5.5 0 01-.395.805H9.333a1.5 1.5 0 00-1.5 1.5v4.292a.5.5 0 01-.806.396 2.5 2.5 0 100 3.959.5.5 0 01.806.395v4.292a1.5 1.5 0 001.5 1.5h4.292a.5.5 0 01.396.805 2.5 2.5 0 103.958 0 .5.5 0 01.396-.805h4.292a1.5 1.5 0 001.5-1.5v-4.292a.5.5 0 01.805-.396 2.5 2.5 0 100-3.958.5.5 0 01-.805-.396V9.333a1.5 1.5 0 00-1.5-1.5h-4.292a.5.5 0 01-.396-.805A2.5 2.5 0 0016 3zm-4.5 11a.5.5 0 01.5-.5h8a.5.5 0 110 1h-8a.5.5 0 01-.5-.5zm.5 3.5a.5.5 0 100 1h8a.5.5 0 100-1h-8z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgHorizontalViewKcDuotone);
MemoForwardRef.displayName = "HorizontalViewKc";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=HorizontalViewKcDuotone.js.map