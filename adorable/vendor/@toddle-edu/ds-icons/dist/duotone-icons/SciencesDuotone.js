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
const SvgSciencesDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("g", { stroke: colorPair.dark, clipPath: "url(#SciencesDuotone_svg__clip0)" },
            React.createElement("path", { d: "M23.5 16c0 3.795-.88 7.206-2.277 9.651-1.406 2.46-3.27 3.849-5.223 3.849-1.953 0-3.818-1.39-5.223-3.849C9.38 23.206 8.5 19.795 8.5 16s.88-7.206 2.277-9.651C12.182 3.889 14.047 2.5 16 2.5c1.952 0 3.817 1.39 5.223 3.849C22.62 8.794 23.5 12.205 23.5 16z" }),
            React.createElement("path", { d: "M19.75 22.495c-3.287 1.898-6.681 2.841-9.498 2.854-2.832.012-4.968-.908-5.944-2.599-.976-1.69-.705-4 .722-6.447 1.419-2.433 3.933-4.9 7.22-6.798 3.286-1.898 6.68-2.841 9.497-2.854 2.832-.012 4.968.908 5.944 2.599.976 1.69.705 4-.722 6.447-1.419 2.433-3.933 4.9-7.22 6.798z" }),
            React.createElement("path", { d: "M19.75 9.505c3.287 1.897 5.801 4.365 7.22 6.798 1.427 2.446 1.698 4.756.722 6.447-.977 1.69-3.113 2.611-5.945 2.599-2.816-.013-6.21-.956-9.497-2.854-3.287-1.897-5.8-4.365-7.22-6.798-1.427-2.446-1.697-4.756-.721-6.447.976-1.69 3.112-2.611 5.944-2.599 2.816.013 6.21.956 9.497 2.854z" }),
            React.createElement("circle", { cx: 16, cy: 16, r: 2.5, fill: colorPair.light })),
        React.createElement("defs", null,
            React.createElement("clipPath", { id: "SciencesDuotone_svg__clip0" },
                React.createElement("path", { fill: "#fff", d: "M0 0h32v32H0z" })))));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgSciencesDuotone);
MemoForwardRef.displayName = "Sciences";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SciencesDuotone.js.map