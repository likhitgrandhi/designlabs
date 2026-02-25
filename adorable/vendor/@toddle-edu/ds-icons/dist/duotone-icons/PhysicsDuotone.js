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
const SvgPhysicsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M9.5 2a.5.5 0 01.5.5V10a5.5 5.5 0 005.5 5.5h1A6.5 6.5 0 0123 22v7.5a.5.5 0 01-1 0V22a5.5 5.5 0 00-5.5-5.5h-1A6.5 6.5 0 019 10V2.5a.5.5 0 01.5-.5zM12 4.5a.5.5 0 01.5-.5H22V2.5a.5.5 0 011 0v8.017a6.61 6.61 0 01-.434 2.239c-.324.838-.889 1.715-1.842 2.191a.5.5 0 11-.448-.894c.647-.324 1.082-.947 1.358-1.658.188-.486.29-.985.336-1.395H14.5a.5.5 0 010-1H22V8h-9.5a.5.5 0 010-1H22V5h-9.5a.5.5 0 01-.5-.5zM9 21.488a.518.518 0 000 .023v2.978a.523.523 0 000 .022v2.978a.523.523 0 000 .022V29.5a.5.5 0 001 0V28h9.5a.5.5 0 000-1H10v-2h9.5a.5.5 0 000-1H10v-2h7.5a.5.5 0 000-1h-7.47c.046-.41.148-.909.336-1.395.276-.712.711-1.334 1.358-1.658a.5.5 0 10-.447-.894c-.954.476-1.519 1.354-1.843 2.191A6.607 6.607 0 009 21.488z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgPhysicsDuotone);
MemoForwardRef.displayName = "Physics";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PhysicsDuotone.js.map