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
const SvgSubjectFocusDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M27 2.5a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v2a.5.5 0 01-1 0V3h-1.5a.5.5 0 01-.5-.5zM27 29.5a.5.5 0 00.5.5h2a.5.5 0 00.5-.5v-2a.5.5 0 00-1 0V29h-1.5a.5.5 0 00-.5.5zM5 2.5a.5.5 0 00-.5-.5h-2a.5.5 0 00-.5.5v2a.5.5 0 001 0V3h1.5a.5.5 0 00.5-.5zM5 29.5a.5.5 0 01-.5.5h-2a.5.5 0 01-.5-.5v-2a.5.5 0 011 0V29h1.5a.5.5 0 01.5.5zM22 7H7v19a3 3 0 003 3h12a3 3 0 003-3V10a3 3 0 00-3-3zM6 6v20a4 4 0 004 4h12a4 4 0 004-4V10a4 4 0 00-4-4H6z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#fff", d: "M16.654 3.599L6.5 6.5h14a3.017 3.017 0 00-3.846-2.901z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M19.95 6a2.519 2.519 0 00-3.159-1.92L10.07 6h9.88zm-3.433-2.882A3.517 3.517 0 0121 6.5V7H6.5l-.137-.98 10.154-2.902z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M10 18.333c0-.736.597-1.333 1.333-1.333h9.334c.736 0 1.333.597 1.333 1.333v5.334c0 .736-.597 1.333-1.333 1.333h-9.334A1.333 1.333 0 0110 23.667v-5.334z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M20.667 18h-9.334a.333.333 0 00-.333.333v5.334c0 .184.15.333.333.333h9.334c.184 0 .333-.15.333-.333v-5.334a.333.333 0 00-.333-.333zm-9.334-1c-.736 0-1.333.597-1.333 1.333v5.334c0 .736.597 1.333 1.333 1.333h9.334c.736 0 1.333-.597 1.333-1.333v-5.334c0-.736-.597-1.333-1.333-1.333h-9.334z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgSubjectFocusDuotone);
MemoForwardRef.displayName = "SubjectFocus";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SubjectFocusDuotone.js.map