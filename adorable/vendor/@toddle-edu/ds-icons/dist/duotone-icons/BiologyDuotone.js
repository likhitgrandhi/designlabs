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
const SvgBiologyDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M25.854 2.146a.5.5 0 010 .707l-3 3a.5.5 0 01-.708-.707l3-3a.5.5 0 01.708 0z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M22.839 21.425c4.1-4.1 4.1-10.749 0-14.85a.5.5 0 11.707-.707c4.491 4.491 4.491 11.773 0 16.264a11.461 11.461 0 01-3.89 2.56L21.809 29h1.69a.5.5 0 010 1H8.5a.5.5 0 110-1h1.675l1.79-4.027a11.451 11.451 0 01-4.682-2.841.499.499 0 01-.095-.132H4.5a.5.5 0 010-1h9a.5.5 0 010 1H8.613c4.125 3.515 10.327 3.323 14.226-.575zm-9.895 3.808L11.268 29h9.422l-1.988-3.978a11.556 11.556 0 01-5.76.211z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M25.293 6.243a1 1 0 000-1.414l-2.121-2.122a1 1 0 00-1.415 0l-8.485 8.486a1 1 0 000 1.414l2.121 2.121a1 1 0 001.415 0l8.485-8.485z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M22.465 3.414l2.12 2.122-8.484 8.485-2.122-2.121 8.486-8.486zm2.828 1.415a1 1 0 010 1.414l-8.485 8.485a1 1 0 01-1.415 0l-2.12-2.121a1 1 0 010-1.414l8.485-8.486a1 1 0 011.414 0l2.121 2.122z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgBiologyDuotone);
MemoForwardRef.displayName = "Biology";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=BiologyDuotone.js.map