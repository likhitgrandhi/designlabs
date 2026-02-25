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
const SvgWhatsNewDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", d: "M25 16a8.985 8.985 0 01-3.541 7.156c-.567.433-.959 1.08-.959 1.794v.15a.9.9 0 01-.9.9h-7.2a.9.9 0 01-.9-.9v-.15c0-.714-.392-1.36-.959-1.794A9 9 0 1125 16z" }),
        React.createElement("path", { fill: colorPair.light, d: "M18 29h-4a2 2 0 01-2-2v-1h8v1a2 2 0 01-2 2z" }),
        React.createElement("path", { fill: colorPair.dark, d: "M16.5 2a.5.5 0 00-1 0v2a.5.5 0 001 0V2z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M11.5 26.107a1.347 1.347 0 01-.45-1.007v-.15c0-.545-.3-1.068-.782-1.436a9.45 9.45 0 1111.464 0c-.482.368-.782.891-.782 1.436v.15c0 .4-.174.76-.45 1.006V27a2.5 2.5 0 01-2.5 2.5h-4a2.5 2.5 0 01-2.5-2.5v-.893zM7.45 16a8.55 8.55 0 1113.736 6.798c-.653.5-1.136 1.268-1.136 2.152v.15a.45.45 0 01-.243.4H16.5V19a.5.5 0 00-1 0v6.5h-3.307a.45.45 0 01-.243-.4v-.15c0-.884-.483-1.653-1.136-2.152A8.535 8.535 0 017.45 16zm5.05 10.5h7v.5a1.5 1.5 0 01-1.5 1.5h-4a1.5 1.5 0 01-1.5-1.5v-.5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M1.5 16a.5.5 0 01.5-.5h2a.5.5 0 010 1H2a.5.5 0 01-.5-.5zM30 15.5a.5.5 0 010 1h-2a.5.5 0 010-1h2zM5.646 5.646a.5.5 0 01.708 0l1.414 1.415a.5.5 0 01-.707.707L5.646 6.354a.5.5 0 010-.708zM25.646 5.646a.5.5 0 11.708.708l-1.415 1.414a.5.5 0 11-.707-.707l1.415-1.415z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgWhatsNewDuotone);
MemoForwardRef.displayName = "WhatsNew";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=WhatsNewDuotone.js.map