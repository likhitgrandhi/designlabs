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
const SvgGridDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M4.5 6A1.5 1.5 0 016 4.5h7A1.5 1.5 0 0114.5 6v7a1.5 1.5 0 01-1.5 1.5H6A1.5 1.5 0 014.5 13V6zM6 5.5a.5.5 0 00-.5.5v7a.5.5 0 00.5.5h7a.5.5 0 00.5-.5V6a.5.5 0 00-.5-.5H6zM19 4.5A1.5 1.5 0 0017.5 6v7a1.5 1.5 0 001.5 1.5h7a1.5 1.5 0 001.5-1.5V6A1.5 1.5 0 0026 4.5h-7zM18.5 6a.5.5 0 01.5-.5h7a.5.5 0 01.5.5v7a.5.5 0 01-.5.5h-7a.5.5 0 01-.5-.5V6zM19 17.5a1.5 1.5 0 00-1.5 1.5v7a1.5 1.5 0 001.5 1.5h7a1.5 1.5 0 001.5-1.5v-7a1.5 1.5 0 00-1.5-1.5h-7zm-.5 1.5a.5.5 0 01.5-.5h7a.5.5 0 01.5.5v7a.5.5 0 01-.5.5h-7a.5.5 0 01-.5-.5v-7zM6 17.5A1.5 1.5 0 004.5 19v7A1.5 1.5 0 006 27.5h7a1.5 1.5 0 001.5-1.5v-7a1.5 1.5 0 00-1.5-1.5H6zM5.5 19a.5.5 0 01.5-.5h7a.5.5 0 01.5.5v7a.5.5 0 01-.5.5H6a.5.5 0 01-.5-.5v-7z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgGridDuotone);
MemoForwardRef.displayName = "Grid";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=GridDuotone.js.map