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
const SvgCasDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M3 7a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4V7z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M25 4H7a3 3 0 00-3 3v18a3 3 0 003 3h18a3 3 0 003-3V7a3 3 0 00-3-3zM7 3a4 4 0 00-4 4v18a4 4 0 004 4h18a4 4 0 004-4V7a4 4 0 00-4-4H7z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M10.289 20.18c-1.087 0-1.98-.35-2.68-1.05-.7-.7-1.05-1.593-1.05-2.68 0-1.093.356-1.983 1.07-2.67.713-.693 1.613-1.04 2.7-1.04.42 0 .82.067 1.2.2.386.127.706.307.96.54.133.127.2.26.2.4a.481.481 0 01-.13.34.46.46 0 01-.34.13c-.134 0-.274-.067-.42-.2-.4-.36-.89-.54-1.47-.54-.8 0-1.45.273-1.95.82-.494.547-.74 1.22-.74 2.02 0 .813.243 1.493.73 2.04.486.54 1.13.81 1.93.81.686 0 1.25-.23 1.69-.69.133-.133.266-.2.4-.2.126 0 .23.04.31.12.086.08.13.187.13.32a.583.583 0 01-.19.42c-.587.607-1.37.91-2.35.91zM19.039 19.7l-.61-1.44h-3.5l-.61 1.45c-.107.247-.267.37-.48.37a.531.531 0 01-.36-.13.44.44 0 01-.15-.35.72.72 0 01.08-.3l2.66-5.96c.146-.333.36-.5.64-.5.273 0 .486.167.64.5l2.63 5.94c.046.107.07.207.07.3a.47.47 0 01-.15.36.51.51 0 01-.36.14c-.227 0-.394-.127-.5-.38zm-2.35-5.6l-1.39 3.29h2.77l-1.38-3.29zM21.638 18.76c.387.38.83.57 1.33.57.373 0 .703-.103.99-.31.287-.213.43-.513.43-.9a.992.992 0 00-.1-.45 1.22 1.22 0 00-.22-.32c-.08-.08-.21-.16-.39-.24a4.58 4.58 0 00-.44-.19 8.972 8.972 0 00-.53-.17 8.173 8.173 0 01-.68-.25 3.664 3.664 0 01-.57-.35 1.463 1.463 0 01-.44-.58c-.1-.233-.15-.503-.15-.81 0-.653.24-1.153.72-1.5.487-.347 1.053-.52 1.7-.52.68 0 1.233.18 1.66.54.147.127.22.26.22.4 0 .12-.043.223-.13.31a.435.435 0 01-.32.13.602.602 0 01-.37-.15 1.72 1.72 0 00-1.1-.4c-.36 0-.68.1-.96.3-.28.193-.42.477-.42.85 0 .187.033.347.1.48a.92.92 0 00.34.34c.16.093.303.167.43.22.127.047.32.113.58.2.26.08.457.147.59.2.14.047.32.13.54.25.22.12.387.247.5.38.12.127.223.297.31.51.093.213.14.457.14.73 0 .693-.24 1.227-.72 1.6-.473.367-1.05.55-1.73.55-.8 0-1.447-.227-1.94-.68a.569.569 0 01-.21-.43.463.463 0 01.47-.47.53.53 0 01.37.16z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgCasDuotone);
MemoForwardRef.displayName = "Cas";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=CasDuotone.js.map