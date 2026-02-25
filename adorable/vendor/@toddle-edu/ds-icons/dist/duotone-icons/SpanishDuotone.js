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
const SvgSpanishDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M3 7a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4V7z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M7 4h18a3 3 0 013 3v18a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3zM3 7a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4V7zm14.048 11.596c.126 0 .263.034.424.183.458.447.973.653 1.523.653.756 0 1.627-.424 1.627-1.386 0-.97-.869-1.24-1.88-1.555l-.045-.014c-1.03-.32-2.107-.79-2.107-2.28 0-1.615 1.443-2.313 2.771-2.313.756 0 1.444.229 1.902.618.195.172.252.32.252.458a.504.504 0 01-.515.504c-.104 0-.218-.011-.424-.171-.401-.321-.802-.459-1.26-.459-.733 0-1.581.401-1.581 1.318 0 .88.742 1.121 1.656 1.419l.005.001c1.088.344 2.382.756 2.382 2.371 0 1.684-1.363 2.463-2.806 2.463-.836 0-1.65-.252-2.222-.78a.642.642 0 01-.24-.492.53.53 0 01.538-.538zm-2.012-2.6c0 .149-.068.492-.55.492H11.12v2.704h3.78c.481 0 .55.343.55.504 0 .16-.069.504-.55.504h-4.238c-.458 0-.676-.218-.676-.676v-6.758c0-.459.218-.676.676-.676h4.055c.492 0 .561.344.561.504 0 .149-.069.492-.561.492h-3.597v2.429h3.368c.48 0 .55.332.55.48z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgSpanishDuotone);
MemoForwardRef.displayName = "Spanish";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SpanishDuotone.js.map