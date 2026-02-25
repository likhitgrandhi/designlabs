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
const SvgLearnerProfileDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M8.206 6.283C6.676 8.24 6.078 10.61 6 12.028a.5.5 0 01-.021.12l-1.602 5.205a.5.5 0 00.478.647H6a.5.5 0 01.5.5v3A3.5 3.5 0 0010 25h1.5a.5.5 0 01.5.5v3a.5.5 0 00.5.5h9.882c.377 0 .664-.424.51-.787-.395-.932-.88-2.07-1.34-2.99-.313-.627-.338-1.309-.207-1.99.13-.674.419-1.378.77-2.082.344-.687.762-1.402 1.18-2.114l.031-.055c.431-.736.86-1.473 1.227-2.206.93-1.86 1.185-5.208-.016-8.15C23.357 5.735 20.771 3.24 15.975 3c-3.827-.192-6.258 1.353-7.769 3.283zm-.787-.616c1.698-2.17 4.433-3.875 8.606-3.666 5.204.26 8.119 3.015 9.438 6.248 1.3 3.184 1.054 6.835-.016 8.975-.383.767-.83 1.53-1.258 2.263l-.023.04c-.424.724-.828 1.414-1.156 2.072-.336.671-.579 1.28-.683 1.824-.104.538-.066.98.12 1.354.477.952.973 2.12 1.366 3.046.426 1.006-.321 2.177-1.431 2.177H12.5a1.5 1.5 0 01-1.5-1.5V26h-1a4.5 4.5 0 01-4.5-4.5V19h-.646A1.5 1.5 0 013.42 17.06l1.585-5.149c.1-1.587.757-4.126 2.414-6.243z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M11.5 13.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgLearnerProfileDuotone);
MemoForwardRef.displayName = "LearnerProfile";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=LearnerProfileDuotone.js.map