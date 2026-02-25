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
const SvgReflectionAfterTeachingDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M11.525 3.016c7.83-.391 10.113 6.361 10.276 9.297l1.585 5.153a.934.934 0 01-.892 1.208h-1.182v3.116a3.735 3.735 0 01-3.735 3.735h-1.968v3.62a.934.934 0 01-.934.934H4.931c-.694 0-1.206-.756-.975-1.41.4-1.133.924-2.638 1.421-3.633.979-1.958-1.167-4.781-2.635-7.717C.785 13.404 1.74 3.506 11.525 3.016z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M11.91 6.725c-1.496 1.912-2.08 4.23-2.158 5.616a.5.5 0 01-.021.12l-1.586 5.152a.434.434 0 00.415.561h1.182a.5.5 0 01.5.5v3.116a3.235 3.235 0 003.235 3.235h1.648a.5.5 0 01.5.5v2.98c0 .24.194.434.433.434h10.065c.327 0 .58-.37.445-.688-.391-.924-.878-2.07-1.339-2.992-.601-1.203-.209-2.597.392-3.921.308-.68.693-1.385 1.085-2.093l.148-.267c.347-.625.695-1.251 1.01-1.883.91-1.817 1.165-5.12-.004-8.025-1.149-2.857-3.67-5.32-8.356-5.554-3.742-.187-6.118 1.323-7.594 3.21zm-.788-.616c1.664-2.126 4.345-3.796 8.432-3.592 5.1.255 7.949 2.985 9.234 6.18 1.265 3.145 1.02 6.748-.03 8.845-.325.653-.684 1.3-1.03 1.922l-.148.266c-.392.71-.758 1.382-1.048 2.02-.594 1.311-.785 2.308-.408 3.062.477.955.976 2.132 1.365 3.049.406.96-.305 2.078-1.366 2.078H16.058a1.434 1.434 0 01-1.433-1.433v-2.481h-1.148a4.235 4.235 0 01-4.235-4.235v-2.616H8.56a1.434 1.434 0 01-1.37-1.855l1.567-5.095c.1-1.555.743-4.042 2.365-6.115zm2.223 5.797a.5.5 0 01.5-.5h2.936a.5.5 0 010 1h-2.936a.5.5 0 01-.5-.5zm2.007 3.502a1.017 1.017 0 100-2.034 1.017 1.017 0 000 2.034z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgReflectionAfterTeachingDuotone);
MemoForwardRef.displayName = "ReflectionAfterTeaching";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ReflectionAfterTeachingDuotone.js.map