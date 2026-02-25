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
const SvgHindiDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M3 7a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4V7z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M7 4h18a3 3 0 013 3v18a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3zM3 7a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4V7zm18.125 5.225a.54.54 0 00.541-.543c0-.3-.24-.542-.622-.542h-3.312a.54.54 0 00-.542.542c0 .302.24.543.542.543h1.044v3.332a6.712 6.712 0 01-1.887.28 8.99 8.99 0 01-1.887-.18c.361-.18.642-.462.863-.823.221-.361.321-.763.321-1.204 0-.783-.26-1.426-.762-1.907-.522-.482-1.185-.723-2.008-.723-.361 0-.763.06-1.204.14-.241.06-.462.12-.683.181a.531.531 0 00-.341.683c.1.26.401.401.662.32a4.754 4.754 0 011.506-.26c.522 0 .923.14 1.224.421.302.282.462.663.462 1.145 0 .502-.18.903-.542 1.204-.381.281-.602.422-1.244.422h-.14a.553.553 0 00-.523.562c.02.3.261.522.542.522h.301c.723 0 1.004.18 1.405.521.402.362.603.844.603 1.466 0 .522-.181.923-.522 1.244-.341.302-.803.462-1.365.462-.482 0-.964-.14-1.466-.401a8.314 8.314 0 01-1.244-.904.527.527 0 00-.723.04c-.18.221-.16.543.04.723 1.165 1.064 2.349 1.606 3.513 1.606.883 0 1.606-.24 2.148-.723.542-.481.823-1.124.823-1.886 0-.743-.24-1.325-.703-1.767.442.12.884.18 1.325.18.602 0 1.145-.06 1.586-.18v4.135a.582.582 0 001.164 0v-8.632h1.105z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgHindiDuotone);
MemoForwardRef.displayName = "Hindi";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=HindiDuotone.js.map