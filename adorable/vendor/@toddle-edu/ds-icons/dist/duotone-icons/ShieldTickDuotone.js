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
const SvgShieldTickDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("g", { fill: colorPair.dark, clipPath: "url(#ShieldTickDuotone_svg__clip0_1676_1273)" },
            React.createElement("path", { d: "M22.354 12.354a.5.5 0 00-.708-.708L15 18.293l-2.646-2.647a.5.5 0 00-.708.708l3 3a.5.5 0 00.708 0l7-7z" }),
            React.createElement("path", { fillRule: "evenodd", d: "M16.606 2.636a2.5 2.5 0 00-1.212 0l-10 2.5A2.5 2.5 0 003.5 7.562v5.771a16.5 16.5 0 0010.154 15.231l2.154.898a.5.5 0 00.384 0l2.154-.898A16.5 16.5 0 0028.5 13.334V7.561a2.5 2.5 0 00-1.894-2.426l-10-2.5zm-.97.97a1.5 1.5 0 01.728 0l10 2.5A1.5 1.5 0 0127.5 7.562v5.771a15.5 15.5 0 01-9.538 14.308L16 28.458l-1.961-.817A15.5 15.5 0 014.5 13.333V7.562a1.5 1.5 0 011.136-1.456l10-2.5z", clipRule: "evenodd" })),
        React.createElement("defs", null,
            React.createElement("clipPath", { id: "ShieldTickDuotone_svg__clip0_1676_1273" },
                React.createElement("path", { fill: "#fff", d: "M0 0h32v32H0z", transform: "rotate(-180 16 16)" })))));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgShieldTickDuotone);
MemoForwardRef.displayName = "ShieldTick";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ShieldTickDuotone.js.map