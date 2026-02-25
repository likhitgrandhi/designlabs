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
const SvgKeyConceptDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M12.5 5.5a3.5 3.5 0 117 0H24A2.5 2.5 0 0126.5 8v4.5a3.5 3.5 0 110 7V24a2.5 2.5 0 01-2.5 2.5h-4.5a3.5 3.5 0 11-7 0H8A2.5 2.5 0 015.5 24v-4.5a3.5 3.5 0 110-7V8A2.5 2.5 0 018 5.5h4.5zM16 3a2.5 2.5 0 00-2.465 2.917.5.5 0 01-.494.583H8A1.5 1.5 0 006.5 8v5.041a.5.5 0 01-.583.494 2.5 2.5 0 100 4.93.5.5 0 01.583.494V24A1.5 1.5 0 008 25.5h5.041a.5.5 0 01.494.583 2.5 2.5 0 104.93 0 .5.5 0 01.494-.583H24a1.5 1.5 0 001.5-1.5v-5.041a.5.5 0 01.583-.494 2.5 2.5 0 100-4.93.5.5 0 01-.583-.494V8A1.5 1.5 0 0024 6.5h-5.041a.5.5 0 01-.494-.583A2.5 2.5 0 0016 3z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M20 16a4 4 0 11-8 0 4 4 0 018 0z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16 19a3 3 0 100-6 3 3 0 000 6zm0 1a4 4 0 100-8 4 4 0 000 8z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgKeyConceptDuotone);
MemoForwardRef.displayName = "KeyConcept";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=KeyConceptDuotone.js.map