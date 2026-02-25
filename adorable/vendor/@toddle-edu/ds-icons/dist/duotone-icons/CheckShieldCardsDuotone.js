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
const SvgCheckShieldCardsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("rect", { width: 20, height: 24, x: 1, y: 6.176, fill: "#fff", rx: 4, transform: "rotate(-15 1 6.176)" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M1.552 10.17a4.5 4.5 0 013.182-5.512l11.591-3.106a4.5 4.5 0 015.512 3.182l4.14 15.455a4.5 4.5 0 01-3.181 5.512l-11.591 3.105a4.5 4.5 0 01-5.512-3.182L1.553 10.17zm3.441-4.546a3.5 3.5 0 00-2.475 4.287L6.66 25.366a3.5 3.5 0 004.287 2.474l11.591-3.105a3.5 3.5 0 002.475-4.287L20.87 4.993a3.5 3.5 0 00-4.287-2.475L4.994 5.624z", clipRule: "evenodd" }),
        React.createElement("rect", { width: 20, height: 24, x: 7, y: 6, fill: "#fff", rx: 4 }),
        React.createElement("path", { fill: colorPair.light, d: "M12.5 14.463L17 13l4.5 1.463v2.689a6 6 0 01-3.872 5.61L17 23l-.628-.238a6 6 0 01-3.872-5.61v-2.689z" }),
        React.createElement("path", { fill: colorPair.dark, d: "M19.834 16.372a.5.5 0 00-.668-.744l-3 2.7-1.332-1.2a.5.5 0 10-.668.744l1.666 1.5a.5.5 0 00.67 0l3.332-3z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16.845 12.524a.5.5 0 01.31 0l4.5 1.464a.5.5 0 01.345.475v2.689a6.5 6.5 0 01-4.194 6.077l-.629.239a.5.5 0 01-.354 0l-.629-.239A6.5 6.5 0 0112 17.152v-2.689a.5.5 0 01.345-.475l4.5-1.463zM13 14.828v2.325a5.5 5.5 0 003.549 5.142l.451.171.451-.17A5.5 5.5 0 0021 17.151v-2.325l-4-1.301-4 1.3z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M6.5 10A4.5 4.5 0 0111 5.5h12a4.5 4.5 0 014.5 4.5v16a4.5 4.5 0 01-4.5 4.5H11A4.5 4.5 0 016.5 26V10zM11 6.5A3.5 3.5 0 007.5 10v16a3.5 3.5 0 003.5 3.5h12a3.5 3.5 0 003.5-3.5V10A3.5 3.5 0 0023 6.5H11z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgCheckShieldCardsDuotone);
MemoForwardRef.displayName = "CheckShieldCards";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=CheckShieldCardsDuotone.js.map