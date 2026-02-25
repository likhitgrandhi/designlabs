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
const SvgChemistryDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M24.005 29.5H7.995c-2.373 0-3.807-2.626-2.523-4.622L7 22.5 9.25 19s4.25-2 6.75.5 5.834.5 6.75-.5L25 22.5l1.529 2.378c1.283 1.996-.15 4.622-2.524 4.622z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M11 3h10a1 1 0 010 2H11a1 1 0 110-2zm10 3a2 2 0 000-4H11a2 2 0 100 4v9.353l-5.949 9.254a3.463 3.463 0 00-.561 1.887C4.49 28.314 5.94 30 7.995 30h16.01c2.054 0 3.505-1.685 3.506-3.506 0-.634-.175-1.285-.562-1.887L21 15.353V6zm3.005 23c1.466 0 2.502-1.202 2.504-2.502.001-.454-.124-.92-.4-1.35L22.65 19.77a6.852 6.852 0 01-2.562 1.278c-1.387.344-3.04.208-4.442-1.194-1.089-1.089-2.582-1.225-3.892-1.046a8.952 8.952 0 00-2.127.573l-.039.017-3.697 5.75c-.274.428-.4.89-.4 1.34C5.487 27.792 6.524 29 7.994 29h16.01zm-4.156-8.923a5.839 5.839 0 002.258-1.154L20 15.647V6h-8v9.647l-1.547 2.406a9.579 9.579 0 011.167-.236c1.44-.196 3.322-.082 4.734 1.33 1.097 1.097 2.36 1.211 3.495.93zM13.499 8a.5.5 0 100 1h3a.5.5 0 000-1h-3zm-.5 3.5a.5.5 0 01.5-.5h3a.5.5 0 010 1h-3a.5.5 0 01-.5-.5zm.5 2.5a.5.5 0 100 1h3a.5.5 0 100-1h-3z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgChemistryDuotone);
MemoForwardRef.displayName = "Chemistry";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ChemistryDuotone.js.map