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
const SvgOpenBookDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("rect", { width: 26, height: 20, x: 3, y: 8, fill: colorPair.light, rx: 2 }),
        React.createElement("path", { fill: "#fff", d: "M16 7.236a2 2 0 011.106-1.789l4-2A2 2 0 0124 5.237v16.655a2 2 0 01-.94 1.696l-5.53 3.456a1 1 0 01-1.53-.848V7.236z" }),
        React.createElement("path", { fill: "#fff", d: "M16 7.236a2 2 0 00-1.106-1.789l-4-2A2 2 0 008 5.237V21.89a2 2 0 00.94 1.697L16 28V7.236z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16.882 5a2.497 2.497 0 00-.882.736A2.497 2.497 0 0015.118 5l-4-2C9.456 2.17 7.5 3.378 7.5 5.236V7.5H5A2.5 2.5 0 002.5 10v16A2.5 2.5 0 005 28.5h22a2.5 2.5 0 002.5-2.5V10A2.5 2.5 0 0027 7.5h-2.5V5.236c0-1.858-1.956-3.067-3.618-2.236l-4 2zm4.447-1.106A1.5 1.5 0 0123.5 5.236v16.656a1.5 1.5 0 01-.705 1.272l-5.53 3.456a.5.5 0 01-.765-.424V7.236a1.5 1.5 0 01.83-1.342l4-2zM15.5 7.236v18.96a.5.5 0 01-.765.424l-5.53-3.457a1.5 1.5 0 01-.705-1.271V5.236a1.5 1.5 0 012.17-1.341l4 2a1.5 1.5 0 01.83 1.341zM5 8.5h2.5v13.392a2.5 2.5 0 001.175 2.12l5.53 3.456.054.032H5A1.5 1.5 0 013.5 26V10A1.5 1.5 0 015 8.5zm19.5 0v13.392a2.5 2.5 0 01-1.175 2.12l-5.53 3.456a1.595 1.595 0 01-.054.032H27a1.5 1.5 0 001.5-1.5V10A1.5 1.5 0 0027 8.5h-2.5z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgOpenBookDuotone);
MemoForwardRef.displayName = "OpenBook";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=OpenBookDuotone.js.map