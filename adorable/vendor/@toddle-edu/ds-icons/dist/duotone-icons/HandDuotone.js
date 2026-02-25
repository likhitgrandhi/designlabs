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
const SvgHandDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M14.5 4.5A2.49 2.49 0 0013 4a2.5 2.5 0 00-2.5 2.5v10.793l-1.6-1.6a3.167 3.167 0 00-3.996-.396l-.357.237a1.5 1.5 0 00-.423 2.069l5.013 7.667A10.448 10.448 0 0017.88 30a9.619 9.619 0 009.619-9.619V10.5a2.5 2.5 0 00-4-2v-2a2.5 2.5 0 00-4-2 2.5 2.5 0 00-5 0zm4 2.009V4.5a1.5 1.5 0 00-3 0v11a.5.5 0 01-1 0v-9a1.5 1.5 0 00-3 0v12a.5.5 0 01-.854.353L8.192 16.4a2.167 2.167 0 00-2.734-.27l-.356.237a.5.5 0 00-.141.69l5.013 7.666A9.448 9.448 0 0017.88 29a8.619 8.619 0 008.619-8.619V10.5a1.5 1.5 0 10-3 0v5a.5.5 0 11-1 0v-9a1.5 1.5 0 10-3 0v9a.5.5 0 01-1 0V6.509z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgHandDuotone);
MemoForwardRef.displayName = "Hand";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=HandDuotone.js.map