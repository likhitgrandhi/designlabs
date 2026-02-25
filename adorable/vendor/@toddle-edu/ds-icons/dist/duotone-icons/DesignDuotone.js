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
const SvgDesignDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, d: "M18 24.5a.5.5 0 001 0h-1zM18 13v11.5h1V13h-1z" }),
        React.createElement("path", { fill: colorPair.light, stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M12.5 24.5v-13h7v13h-7z" }),
        React.createElement("path", { fill: colorPair.dark, d: "M15.5 23a.5.5 0 001 0h-1zm0-12v12h1V11h-1z" }),
        React.createElement("path", { fill: "#fff", d: "M19.5 24.5l-3.09 4.415a.5.5 0 01-.82 0L12.5 24.5h7z" }),
        React.createElement("path", { fill: colorPair.dark, d: "M16.41 28.915l-.41-.287.41.287zM19.5 24.5l.41.287A.5.5 0 0019.5 24v.5zm-7 0V24a.5.5 0 00-.41.787l.41-.287zm3.09 4.415l.41-.287-.41.287zm1.23.287l3.09-4.415-.82-.574L16 28.628l.82.574zM19.5 24h-7v1h7v-1zm-7.41.787l3.09 4.415.82-.574-3.09-4.415-.82.574zM16 28.628l-.82.574a1 1 0 001.64 0l-.82-.574z" }),
        React.createElement("path", { stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M15 28h2l-.106.211a1 1 0 01-1.788 0L15 28z" }),
        React.createElement("path", { fill: "#fff", stroke: colorPair.dark, d: "M12.5 11.5h7c.167-1.167-.3-3.5-3.5-3.5s-3.667 2.333-3.5 3.5z" }),
        React.createElement("path", { stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M28 16.5c0-6.627-5.373-12-12-12S4 9.873 4 16.5M3.5 4.5h25" }),
        React.createElement("rect", { width: 3, height: 3, x: 14.5, y: 2.5, fill: colorPair.light, stroke: colorPair.dark, rx: 0.5 }),
        React.createElement("path", { fill: colorPair.light, stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M3 3h3v3H3z" }),
        React.createElement("path", { fill: colorPair.light, stroke: colorPair.dark, strokeLinejoin: "round", d: "M3 15h3v3H3z" }),
        React.createElement("path", { fill: colorPair.light, stroke: colorPair.dark, strokeLinecap: "round", strokeLinejoin: "round", d: "M26 3h3v3h-3z" }),
        React.createElement("path", { fill: colorPair.light, stroke: colorPair.dark, strokeLinejoin: "round", d: "M26 15h3v3h-3z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgDesignDuotone);
MemoForwardRef.displayName = "Design";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=DesignDuotone.js.map