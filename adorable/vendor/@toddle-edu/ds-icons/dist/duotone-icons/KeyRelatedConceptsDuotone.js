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
const SvgKeyRelatedConceptsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("g", { fillRule: "evenodd", clipPath: "url(#KeyRelatedConceptsDuotone_svg__clip0)", clipRule: "evenodd" },
            React.createElement("path", { fill: "#fff", d: "M1 11a4 4 0 014-4h8v4.268a2 2 0 110 3.465V19H8.733a2 2 0 10-3.465 0H1v-8z" }),
            React.createElement("path", { fill: colorPair.dark, d: "M.5 11A4.5 4.5 0 015 6.5h8a.5.5 0 01.5.5v3.55a2.5 2.5 0 110 4.9V19a.5.5 0 01-.5.5H8.733a.5.5 0 01-.433-.75 1.5 1.5 0 10-2.6 0 .5.5 0 01-.432.75H1a.5.5 0 01-.5-.5v-8zM5 7.5A3.5 3.5 0 001.5 11v7.5h3.05a2.5 2.5 0 114.9 0h3.05v-3.768a.5.5 0 01.75-.432 1.5 1.5 0 100-2.6.5.5 0 01-.75-.432V7.5H5z" }),
            React.createElement("path", { fill: colorPair.light, d: "M28.627 4.864a4 4 0 00-4.9-2.829L16 4.105l1.105 4.123a2 2 0 11.897 3.347l1.104 4.122 4.122-1.105a2 2 0 103.347-.897l4.122-1.104-2.07-7.727z" }),
            React.createElement("path", { fill: colorPair.dark, d: "M15.567 3.856a.5.5 0 01.304-.233l7.727-2.07a4.5 4.5 0 015.512 3.181l2.07 7.728a.5.5 0 01-.354.612l-3.428.919a2.5 2.5 0 11-4.733 1.268l-3.43.919a.5.5 0 01-.612-.354l-1.105-4.122a.5.5 0 01.613-.612 1.5 1.5 0 10-.673-2.51.5.5 0 01-.836-.225l-1.105-4.122a.5.5 0 01.05-.38zm1.046.603l.789 2.946a2.5 2.5 0 111.268 4.733l.79 2.947 3.639-.976a.5.5 0 01.612.613 1.5 1.5 0 102.511-.673.5.5 0 01.224-.836l3.639-.975-1.941-7.245a3.5 3.5 0 00-4.287-2.475L16.613 4.46z" }),
            React.createElement("path", { fill: "#fff", d: "M19 22a2 2 0 001.733-3H25v8a4 4 0 01-4 4h-8v-4.268a2 2 0 110-3.465V19h4.268A2 2 0 0019 22z" }),
            React.createElement("path", { fill: colorPair.dark, d: "M12.5 19a.5.5 0 01.5-.5h4.268a.5.5 0 01.433.75 1.5 1.5 0 102.6 0 .5.5 0 01.432-.75H25a.5.5 0 01.5.5v8a4.5 4.5 0 01-4.5 4.5h-8a.5.5 0 01-.5-.5v-3.55a2.5 2.5 0 110-4.9V19zm1 .5v3.767a.5.5 0 01-.75.433 1.5 1.5 0 100 2.6.5.5 0 01.75.432V30.5H21a3.5 3.5 0 003.5-3.5v-7.5h-3.05a2.5 2.5 0 11-4.9 0H13.5z" }),
            React.createElement("path", { fill: colorPair.light, d: "M9 18c0 .364-.097.706-.267 1H13v4.267a2 2 0 100 3.465V31H5a4 4 0 01-4-4v-8h4.268A2 2 0 119 18z" }),
            React.createElement("path", { fill: colorPair.dark, d: "M4.5 18a2.5 2.5 0 114.95.5H13a.5.5 0 01.5.5v4.267a.5.5 0 01-.75.433 1.5 1.5 0 100 2.6.5.5 0 01.75.432V31a.5.5 0 01-.5.5H5A4.5 4.5 0 01.5 27v-8a.5.5 0 01.5-.5h3.55a2.508 2.508 0 01-.05-.5zM7 16.5a1.5 1.5 0 00-1.3 2.25.5.5 0 01-.432.75H1.5V27A3.5 3.5 0 005 30.5h7.5v-3.05a2.5 2.5 0 110-4.9V19.5H8.733a.5.5 0 01-.433-.75A1.5 1.5 0 007 16.5z" })),
        React.createElement("defs", null,
            React.createElement("clipPath", { id: "KeyRelatedConceptsDuotone_svg__clip0" },
                React.createElement("path", { fill: "#fff", d: "M0 0h32v32H0z" })))));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgKeyRelatedConceptsDuotone);
MemoForwardRef.displayName = "KeyRelatedConcepts";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=KeyRelatedConceptsDuotone.js.map