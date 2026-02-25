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
const SvgReflectionDuringTeachingDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16.083 4.926c-3.36-.133-6.301.944-8.417 2.938a.5.5 0 11-.686-.728c2.33-2.196 5.541-3.352 9.143-3.21 4.4.174 8.19 2.49 10.26 5.851a.5.5 0 11-.851.525c-1.894-3.074-5.377-5.216-9.449-5.376z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M10.768 11.95c-1.14 1.456-1.585 3.225-1.644 4.278a.5.5 0 01-.021.119L7.877 20.33a.222.222 0 00.212.288h.914a.5.5 0 01.5.5v2.408a2.387 2.387 0 002.387 2.387h1.274a.5.5 0 01.5.5v2.305c0 .122.1.221.222.221h7.78c.08 0 .159-.041.211-.122a.267.267 0 00.029-.252c-.303-.715-.677-1.597-1.032-2.306-.49-.982-.164-2.104.301-3.13.24-.53.54-1.079.843-1.625l.114-.207c.269-.483.536-.965.78-1.451.686-1.374.885-3.893-.008-6.111-.873-2.17-2.785-4.044-6.36-4.223-2.854-.143-4.656 1.007-5.776 2.438zm-.787-.616c1.307-1.671 3.414-2.98 6.613-2.82 3.99.199 6.23 2.34 7.238 4.847.99 2.459.8 5.279-.026 6.932-.254.507-.533 1.01-.8 1.49l-.114.205a22.449 22.449 0 00-.806 1.554c-.459 1.012-.583 1.738-.317 2.27.37.742.758 1.655 1.058 2.363.345.816-.257 1.764-1.16 1.764h-7.781a1.222 1.222 0 01-1.222-1.221v-1.805h-.774a3.387 3.387 0 01-3.387-3.387v-1.909H8.09c-.822 0-1.41-.795-1.168-1.58L8.13 16.11c.081-1.222.586-3.159 1.852-4.776z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M11.675 15.885a.5.5 0 01.5-.5h2.27a.5.5 0 010 1h-2.27a.5.5 0 01-.5-.5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M14.126 17.806a.786.786 0 11-1.573 0 .786.786 0 011.573 0z" }),
        React.createElement("path", { fill: colorPair.light, d: "M13 3a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1V3z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M17 3h-3v3h3V3zm-3-1a1 1 0 00-1 1v3a1 1 0 001 1h3a1 1 0 001-1V3a1 1 0 00-1-1h-3z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M2 12a3 3 0 116 0 3 3 0 01-6 0z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M3 12a2 2 0 104 0 2 2 0 00-4 0zm2-3a3 3 0 100 6 3 3 0 000-6z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M24.5 12l5-.5-2 5-3-4.5z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M29.9 11.2a.5.5 0 01.064.486l-2 5a.5.5 0 01-.88.091l-3-4.5a.5.5 0 01.366-.774l5-.5a.5.5 0 01.45.196zm-1.17.88l-3.352.335 2.01 3.017 1.342-3.353z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgReflectionDuringTeachingDuotone);
MemoForwardRef.displayName = "ReflectionDuringTeaching";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ReflectionDuringTeachingDuotone.js.map