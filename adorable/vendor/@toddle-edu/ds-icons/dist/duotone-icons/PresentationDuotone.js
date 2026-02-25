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
const SvgPresentationDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M8 3a4 4 0 00-4 4v13.344C4 22.904 6.4 25 9.333 25h13.334C25.6 25 28 22.905 28 20.344V7a4 4 0 00-4-4H8z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M8 3.5A3.5 3.5 0 004.5 7v13.344c0 2.223 2.11 4.156 4.833 4.156h13.334c2.723 0 4.833-1.933 4.833-4.156V7A3.5 3.5 0 0024 3.5H8zM3.5 7A4.5 4.5 0 018 2.5h16A4.5 4.5 0 0128.5 7v13.344c0 2.898-2.69 5.156-5.833 5.156H9.333C6.19 25.5 3.5 23.242 3.5 20.344V7z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M11.5 11a.5.5 0 01.5-.5h8a.5.5 0 010 1h-8a.5.5 0 01-.5-.5zM11.5 17a.5.5 0 01.5-.5h8a.5.5 0 010 1h-8a.5.5 0 01-.5-.5zM20.776 24.553a.5.5 0 01.671.223l2 4a.5.5 0 11-.894.448l-2-4a.5.5 0 01.223-.671zM11.224 24.553a.5.5 0 01.223.67l-2 4a.5.5 0 11-.894-.447l2-4a.5.5 0 01.67-.223z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgPresentationDuotone);
MemoForwardRef.displayName = "Presentation";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PresentationDuotone.js.map