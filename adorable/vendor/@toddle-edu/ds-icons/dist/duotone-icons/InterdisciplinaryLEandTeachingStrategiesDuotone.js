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
const SvgInterdisciplinaryLEandTeachingStrategiesDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16.424 5.7L16 4.485 15.575 5.7 5.825 13.5h-1.4l1.135.801L8.61 26.5H22.84l1.147.81-.467-1.334 3.042-12.166L16.424 5.7zm-1.471 1.778L7.425 13.5h5.42l2.108-6.022zm-8.141 7.707l2.268 9.073 2.097-5.992-4.365-3.081zM9.705 25.5h11.72l-9.398-6.634L9.705 25.5zm13.215-1.242l2.44-9.758h-5.855l3.415 9.758zM24.575 13.5h-5.42l-2.108-6.022 7.528 6.022zm-17 1h4.92l-.974 2.785L7.575 14.5zm5.98 0l-1.185 3.385 9.642 6.806L18.445 14.5h-4.89zM16 7.514L13.905 13.5h4.19L16 7.514z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, fillRule: "evenodd", d: "M20 6a4 4 0 11-8 0 4 4 0 018 0zm-7 20a4 4 0 11-8 0 4 4 0 018 0zm10 4a4 4 0 100-8 4 4 0 000 8zm7-16a4 4 0 11-8 0 4 4 0 018 0zM6 18a4 4 0 100-8 4 4 0 000 8z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16 9a3 3 0 100-6 3 3 0 000 6zm0 1a4 4 0 100-8 4 4 0 000 8zM9 29a3 3 0 100-6 3 3 0 000 6zm0 1a4 4 0 100-8 4 4 0 000 8zm17-4a3 3 0 11-6 0 3 3 0 016 0zm1 0a4 4 0 11-8 0 4 4 0 018 0zm-1-9a3 3 0 100-6 3 3 0 000 6zm0 1a4 4 0 100-8 4 4 0 000 8zM9 14a3 3 0 11-6 0 3 3 0 016 0zm1 0a4 4 0 11-8 0 4 4 0 018 0z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgInterdisciplinaryLEandTeachingStrategiesDuotone);
MemoForwardRef.displayName = "InterdisciplinaryLEandTeachingStrategies";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=InterdisciplinaryLEandTeachingStrategiesDuotone.js.map