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
const SvgClipboardPencilLinesDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", d: "M25.432 25V9a4 4 0 00-4-4h-14a4 4 0 00-4 4v16a4 4 0 004 4h14a4 4 0 004-4z" }),
        React.createElement("path", { fill: "#F2F2F2", d: "M10.432 3a2 2 0 000 4h8a2 2 0 100-4h-8zM25.01 14.474l-8.105 8.105v2.947h2.948l8.105-8.105a2.084 2.084 0 00-2.947-2.947z" }),
        React.createElement("path", { fill: colorPair.dark, d: "M9.932 12a.5.5 0 01.5-.5h8a.5.5 0 110 1h-8a.5.5 0 01-.5-.5zM10.432 15.5a.5.5 0 000 1h8a.5.5 0 100-1h-8z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M25.932 25v-4.846l2.38-2.38a2.584 2.584 0 00-2.38-4.351V9a4.5 4.5 0 00-4.5-4.5h-.55a2.5 2.5 0 00-2.45-2h-8a2.5 2.5 0 00-2.45 2h-.55a4.5 4.5 0 00-4.5 4.5v16a4.5 4.5 0 004.5 4.5h14a4.5 4.5 0 004.5-4.5zM7.982 5.5h-.55a3.5 3.5 0 00-3.5 3.5v16a3.5 3.5 0 003.5 3.5h14a3.5 3.5 0 003.5-3.5v-3.846l-4.726 4.726a.5.5 0 01-.353.146h-2.948a.5.5 0 01-.5-.5V22.58a.5.5 0 01.147-.354l8.105-8.105c.087-.087.179-.167.275-.239V9a3.5 3.5 0 00-3.5-3.5h-.55a2.5 2.5 0 01-2.45 2h-8a2.5 2.5 0 01-2.45-2zm.95-.5a1.5 1.5 0 001.5 1.5h8a1.5 1.5 0 100-3h-8a1.5 1.5 0 00-1.5 1.5zm8.473 17.786v2.24h2.24l5.886-5.886-2.24-2.24-5.886 5.886zm6.593-6.593l2.24 2.24 1.366-1.366a1.584 1.584 0 10-2.24-2.24l-1.366 1.366z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgClipboardPencilLinesDuotone);
MemoForwardRef.displayName = "ClipboardPencilLines";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ClipboardPencilLinesDuotone.js.map