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
const SvgStudentAgencyDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#F9F9F9", d: "M8 14a5 5 0 00-5 5v4.09c0 .503.407.91.91.91h8.18a.91.91 0 00.91-.91V19a5 5 0 00-5-5zM24 14a5 5 0 00-5 5v5h9.09a.91.91 0 00.91-.91V19a5 5 0 00-5-5z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M8 5.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM5.5 9a2.5 2.5 0 115 0 2.5 2.5 0 01-5 0zM20.5 9a3.5 3.5 0 117 0 3.5 3.5 0 01-7 0zM24 6.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM16 7.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM13.5 11a2.5 2.5 0 115 0 2.5 2.5 0 01-5 0z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M8 13.5A5.5 5.5 0 002.5 19v4.09c0 .78.63 1.41 1.41 1.41h6.59v.59c0 .78.63 1.41 1.41 1.41h8.18c.78 0 1.41-.63 1.41-1.41v-.59h6.59c.78 0 1.41-.63 1.41-1.41V19a5.5 5.5 0 00-10.384-2.532A5.475 5.475 0 0016 15.5c-1.157 0-2.23.357-3.116.968A5.5 5.5 0 008 13.5zm3.5 11.59v-.59h.59c.78 0 1.41-.63 1.41-1.41V19a5.5 5.5 0 00-.23-1.578A4.48 4.48 0 0116 16.5a4.48 4.48 0 012.73.922A5.5 5.5 0 0018.5 19v5a.5.5 0 00.5.5h1.5v.59a.41.41 0 01-.41.41h-8.18a.41.41 0 01-.41-.41zm1-6.09c0-.256-.021-.506-.062-.75A4.48 4.48 0 0011.5 21v2.5h.59a.41.41 0 00.41-.41V19zm-2 2c0-1.51.608-2.878 1.594-3.872A4.5 4.5 0 003.5 19v4.09c0 .227.183.41.41.41h6.59V21zm9-2c0-.256.021-.506.062-.75A4.48 4.48 0 0120.5 21v2.5h-1V19zm8.59 4.5H21.5V21c0-1.51-.608-2.878-1.593-3.872A4.5 4.5 0 0128.5 19v4.09a.41.41 0 01-.41.41z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#F9F9F9", d: "M11.5 21a4.5 4.5 0 119 0v4.5h-9V21z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgStudentAgencyDuotone);
MemoForwardRef.displayName = "StudentAgency";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=StudentAgencyDuotone.js.map