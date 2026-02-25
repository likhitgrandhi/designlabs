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
const SvgAcademicSetupDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M23.515 18.706l2.314 8.638c.279 1.038 1.369 1.648 2.436 1.362 1.067-.286 1.706-1.36 1.428-2.397l-2.315-8.638c-.2-.747.105-1.526.587-2.147.88-1.136 1.247-2.603.849-4.089-.517-1.927-2.152-3.263-4.052-3.531l1.154 4.308-1.68 1.457-2.184-.422-1.154-4.308c-1.512 1.182-2.26 3.158-1.744 5.085.398 1.485 1.449 2.572 2.78 3.116.728.297 1.38.819 1.58 1.566zM3 23h16v4a2 2 0 01-2 2h-4a2 2 0 01-2-2 2 2 0 01-2 2H5a2 2 0 01-2-2v-4z" }),
        React.createElement("path", { fill: "#fff", d: "M13 3a2 2 0 00-2 2v6a2 2 0 00-2-2H5a2 2 0 00-2 2v12h16V5a2 2 0 00-2-2h-4z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M19.5 9.682V5A2.5 2.5 0 0017 2.5h-4A2.5 2.5 0 0010.5 5v4A2.489 2.489 0 009 8.5H5A2.5 2.5 0 002.5 11v16A2.5 2.5 0 005 29.5h4c.818 0 1.544-.393 2-1 .456.607 1.182 1 2 1h4a2.5 2.5 0 002.5-2.5V15.877a5.25 5.25 0 002.244 1.726c.657.268 1.145.699 1.288 1.232l2.314 8.638c.353 1.318 1.727 2.07 3.048 1.716 1.321-.354 2.135-1.692 1.782-3.01l-2.315-8.638c-.143-.533.064-1.15.499-1.711.969-1.25 1.378-2.876.937-4.524-.572-2.133-2.38-3.603-4.466-3.897a.5.5 0 00-.552.624l1.073 4.006-1.26 1.093-1.638-.316-1.073-4.006a.5.5 0 00-.791-.265c-.42.328-.786.712-1.09 1.137zm0 3.374v-.525a4.392 4.392 0 011.13-2.66l.94 3.505a.5.5 0 00.387.362l2.184.422a.5.5 0 00.422-.113l1.68-1.458a.5.5 0 00.156-.507l-.94-3.506c1.372.446 2.481 1.532 2.872 2.989.354 1.322.031 2.63-.761 3.652-.53.683-.932 1.623-.675 2.583l2.315 8.638c.203.759-.262 1.567-1.075 1.785-.812.218-1.62-.25-1.823-1.008l-2.314-8.638c-.258-.961-1.075-1.574-1.876-1.9-1.197-.49-2.13-1.46-2.485-2.783a4.257 4.257 0 01-.137-.838zm-1-.563V5A1.5 1.5 0 0017 3.5h-4A1.5 1.5 0 0011.5 5v17.5h7v-9.408c-.012-.201-.011-.4 0-.599zM3.5 27v-3.5h7V27A1.5 1.5 0 019 28.5H5A1.5 1.5 0 013.5 27zm0-4.5h7V11A1.5 1.5 0 009 9.5H5A1.5 1.5 0 003.5 11v11.5zm15 1h-7V27a1.5 1.5 0 001.5 1.5h4a1.5 1.5 0 001.5-1.5v-3.5z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgAcademicSetupDuotone);
MemoForwardRef.displayName = "AcademicSetup";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=AcademicSetupDuotone.js.map