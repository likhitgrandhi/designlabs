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
const SvgExtendedEssayDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M25 4H7a3 3 0 00-3 3v18a3 3 0 003 3h18a3 3 0 003-3V7a3 3 0 00-3-3zM7 3a4 4 0 00-4 4v18a4 4 0 004 4h18a4 4 0 004-4V7a4 4 0 00-4-4H7z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M14.327 16.344h-3.374v2.708h3.787c.214 0 .36.054.436.161a.581.581 0 01.115.344.581.581 0 01-.115.345c-.076.107-.222.16-.436.16h-4.246c-.451 0-.677-.225-.677-.677v-6.77c0-.452.226-.677.677-.677h4.063c.214 0 .359.053.435.16a.547.547 0 01.127.345.648.648 0 01-.035.206.483.483 0 01-.172.195.597.597 0 01-.356.092h-3.603v2.433h3.374c.207 0 .348.053.425.16.084.1.126.207.126.322a.649.649 0 01-.035.206.483.483 0 01-.172.196.574.574 0 01-.344.091zM21.219 16.344h-3.374v2.708h3.787c.214 0 .36.054.436.161a.581.581 0 01.115.344.581.581 0 01-.115.345c-.076.107-.222.16-.436.16h-4.246c-.451 0-.677-.225-.677-.677v-6.77c0-.452.226-.677.677-.677h4.062c.215 0 .36.053.436.16a.547.547 0 01.127.345.65.65 0 01-.035.206.484.484 0 01-.172.195.596.596 0 01-.356.092h-3.603v2.433h3.374c.206 0 .348.053.424.16.085.1.127.207.127.322a.651.651 0 01-.035.206.484.484 0 01-.172.196.574.574 0 01-.344.091z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgExtendedEssayDuotone);
MemoForwardRef.displayName = "ExtendedEssay";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ExtendedEssayDuotone.js.map