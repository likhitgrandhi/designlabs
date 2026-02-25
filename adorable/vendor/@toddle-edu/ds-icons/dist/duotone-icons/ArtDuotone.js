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
const SvgArtDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("g", { stroke: colorPair.dark, clipPath: "url(#ArtDuotone_svg__clip0)" },
            React.createElement("path", { fill: "#fff", strokeLinecap: "round", strokeLinejoin: "round", strokeMiterlimit: 10, d: "M19.437 9.5a.429.429 0 01-.384-.207c-.621-1.138-.627-2.012-.46-2.72.087-.366.223-.7.368-1.025l.097-.211c.113-.247.232-.505.31-.742.23-.69.332-1.373.38-1.839a.458.458 0 01.077-.228.094.094 0 01.027-.025s0 0 0 0c.001 0 .004-.003.014-.003.456-.007 1.566.223 2.95 2.434 1.326 2.119.397 3.795-.086 4.45-.046.062-.138.116-.277.116h-3.016z" }),
            React.createElement("path", { fill: colorPair.light, d: "M8.5 9.5h5V27a2.5 2.5 0 01-5 0V9.5z" }),
            React.createElement("path", { fill: "#fff", strokeLinecap: "round", strokeLinejoin: "round", d: "M10.03 3.38L8.5 9.5h5l-1.53-6.12c-.252-1.01-1.688-1.01-1.94 0z" }),
            React.createElement("path", { fill: colorPair.light, d: "M18.5 12.57l.877-3.07h3.246l.877 3.07v.93h-5v-.93zM18.5 27a2.5 2.5 0 005 0V13.5h-5V27z" })),
        React.createElement("defs", null,
            React.createElement("clipPath", { id: "ArtDuotone_svg__clip0" },
                React.createElement("path", { fill: "#fff", d: "M0 0h32v32H0z" })))));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgArtDuotone);
MemoForwardRef.displayName = "Art";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ArtDuotone.js.map