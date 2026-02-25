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
const SvgBinDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#F9F9F9", d: "M20 3h-8a2 2 0 00-2 2v2h12V5a2 2 0 00-2-2z" }),
        React.createElement("path", { fill: colorPair.dark, d: "M13.5 12a.5.5 0 00-1 0v10a.5.5 0 001 0V12zM19 11.5a.5.5 0 01.5.5v10a.5.5 0 01-1 0V12a.5.5 0 01.5-.5z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M12 2.5A2.5 2.5 0 009.5 5v1.5H3a.5.5 0 000 1h1.543l1.628 17.907a4.5 4.5 0 004.482 4.093h10.694a4.5 4.5 0 004.482-4.093L27.457 7.5H29a.5.5 0 000-1h-6.5V5A2.5 2.5 0 0020 2.5h-8zm9.5 4V5A1.5 1.5 0 0020 3.5h-8A1.5 1.5 0 0010.5 5v1.5h11zm-15.953 1l1.62 17.817a3.5 3.5 0 003.486 3.183h10.694a3.5 3.5 0 003.486-3.183L26.453 7.5H5.547z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgBinDuotone);
MemoForwardRef.displayName = "Bin";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=BinDuotone.js.map