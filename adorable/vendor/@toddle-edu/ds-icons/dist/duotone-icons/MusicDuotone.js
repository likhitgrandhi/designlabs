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
const SvgMusicDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M14 8h4v15h-4V8z" }),
        React.createElement("path", { fill: colorPair.light, d: "M13 8l1 1h4l1-1V3a1 1 0 00-1-1h-4a1 1 0 00-1 1v5z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M19 8l-1 1v1.5h1.29a3.5 3.5 0 013.422 4.233l-.315 1.468a3.5 3.5 0 00.734 2.974l.207.25a5.496 5.496 0 011.263 3.175 6.495 6.495 0 01-6.482 6.9H16v-1h2.12a5.495 5.495 0 005.483-5.838 4.496 4.496 0 00-1.033-2.597l-.207-.25a4.5 4.5 0 01-.944-3.823l.315-1.468a2.5 2.5 0 00-2.445-3.024H18V22h.5a.5.5 0 010 1h-5a.5.5 0 010-1h.5V11.5h-1.289a2.5 2.5 0 00-2.444 3.024l.314 1.468a4.5 4.5 0 01-.943 3.824l-.095.114A4.5 4.5 0 008.5 22.81V23a5.5 5.5 0 005.5 5.5h2v1h-2A6.5 6.5 0 017.5 23v-.19a5.5 5.5 0 011.275-3.52l.095-.115a3.5 3.5 0 00.733-2.974l-.314-1.468A3.5 3.5 0 0112.71 10.5h1.29V9l-1-1V3a1 1 0 011-1h4a1 1 0 011 1v5zm-2 14h-2V9h2v13zm1-14.414L17.587 8h-3.171L14 7.586V3h4v4.586z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgMusicDuotone);
MemoForwardRef.displayName = "Music";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=MusicDuotone.js.map