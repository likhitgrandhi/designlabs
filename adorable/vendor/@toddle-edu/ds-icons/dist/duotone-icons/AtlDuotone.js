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
const SvgAtlDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M13.902 5.51a.5.5 0 01.588.392l1.861 9.304 9.392-5.635a.5.5 0 11.514.858l-9.405 5.643 6.473 5.548a.5.5 0 11-.65.76l-6.49-5.563a151.912 151.912 0 01-1.355 2.933c-.959 2.016-2.217 4.533-3.401 6.507a.5.5 0 01-.858-.514c1.16-1.932 2.4-4.414 3.356-6.422a143 143 0 001.304-2.821H6v-1h9.39l-1.88-9.402a.5.5 0 01.392-.588z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, fillRule: "evenodd", d: "M18 6a4 4 0 11-8 0 4 4 0 018 0zm-3 20a4 4 0 11-8 0 4 4 0 018 0zm8 0a4 4 0 100-8 4 4 0 000 8zm7-16a4 4 0 11-8 0 4 4 0 018 0zM6 20a4 4 0 100-8 4 4 0 000 8z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M14 9a3 3 0 100-6 3 3 0 000 6zm0 1a4 4 0 100-8 4 4 0 000 8zm-3 19a3 3 0 100-6 3 3 0 000 6zm0 1a4 4 0 100-8 4 4 0 000 8zm15-8a3 3 0 11-6 0 3 3 0 016 0zm1 0a4 4 0 11-8 0 4 4 0 018 0zm-1-9a3 3 0 100-6 3 3 0 000 6zm0 1a4 4 0 100-8 4 4 0 000 8zM9 16a3 3 0 11-6 0 3 3 0 016 0zm1 0a4 4 0 11-8 0 4 4 0 018 0z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgAtlDuotone);
MemoForwardRef.displayName = "Atl";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=AtlDuotone.js.map