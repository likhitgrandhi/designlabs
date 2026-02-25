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
const SvgSelfStudyDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", fillRule: "evenodd", d: "M26.9 21.38l-6.464 3.752 2.482 4.322 6.464-3.752L26.9 21.38zm-15.263 1.581H4.363v5.701h7.274v-5.7z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, fillRule: "evenodd", d: "M11.637 3H4.363v19.558h7.274V3zm7.191 4.685l-6.515 3.782 7.537 13.126 6.515-3.782-7.537-13.126z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M5.975 3.5c-.82 0-1.485.672-1.485 1.5v17.24h6.93V5c0-.828-.665-1.5-1.485-1.5h-3.96zM12.409 5c0-1.38-1.108-2.5-2.474-2.5h-3.96C4.608 2.5 3.5 3.62 3.5 5v22c0 1.38 1.108 2.5 2.475 2.5h3.96c1.366 0 2.474-1.12 2.474-2.5V12.79c.028.058.059.116.091.174l8.941 15.57a2.473 2.473 0 003.388.917l3.433-1.993a2.502 2.502 0 00.904-3.409l-8.94-15.57a2.473 2.473 0 00-3.388-.916l-3.434 1.993c-.45.26-.787.642-.995 1.08V5zm-.99 18.24H4.49V27c0 .828.666 1.5 1.486 1.5h3.96c.82 0 1.484-.672 1.484-1.5v-3.76zm2.482-12.82a1.5 1.5 0 00-.542 2.045L20.12 24.24l.006-.003 6.002-3.485-6.761-11.774a1.484 1.484 0 00-2.033-.55l-3.433 1.992zm12.724 11.197l-6.003 3.485c-.002 0-.003.002-.005.003l1.683 2.93a1.484 1.484 0 002.032.55l3.433-1.992a1.5 1.5 0 00.543-2.045l-1.683-2.93z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgSelfStudyDuotone);
MemoForwardRef.displayName = "SelfStudy";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SelfStudyDuotone.js.map