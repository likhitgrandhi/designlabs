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
const SvgRelatedConceptsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M7 5.5A1.5 1.5 0 005.5 7v5.255c.003.003.01.013.027.025a.178.178 0 00.133.025 3.8 3.8 0 110 7.39.179.179 0 00-.133.025.086.086 0 00-.026.025l-.001.002V25A1.5 1.5 0 007 26.5h5.255a.085.085 0 00.025-.027.178.178 0 00.025-.133 3.8 3.8 0 117.39 0c-.01.041 0 .094.025.133a.087.087 0 00.025.026l.001.001H25a1.5 1.5 0 001.5-1.5v-5.72-.002a.064.064 0 00-.017-.018.148.148 0 00-.101-.03 3.8 3.8 0 110-7.562.148.148 0 00.101-.028.064.064 0 00.017-.018V7A1.5 1.5 0 0025 5.5h-5.253-.002a.085.085 0 00-.025.027.178.178 0 00-.025.133 3.8 3.8 0 11-7.39 0 .178.178 0 00-.025-.133.085.085 0 00-.025-.026l-.001-.001H7zM4.5 7A2.5 2.5 0 017 4.5h5.253c.385 0 .686.212.86.474.171.258.242.594.164.92a2.8 2.8 0 105.445 0 1.177 1.177 0 01.165-.92 1.03 1.03 0 01.86-.474H25A2.5 2.5 0 0127.5 7v4.62c0 .701-.657 1.1-1.218 1.044a2.8 2.8 0 100 5.572c.56-.056 1.218.343 1.218 1.043V25a2.5 2.5 0 01-2.5 2.5h-5.253a1.03 1.03 0 01-.86-.474 1.178 1.178 0 01-.164-.92 2.8 2.8 0 10-5.445 0c.077.326.006.662-.165.92a1.03 1.03 0 01-.86.474H7A2.5 2.5 0 014.5 25v-5.253c0-.385.212-.686.474-.86.258-.171.594-.242.92-.164a2.8 2.8 0 100-5.445 1.178 1.178 0 01-.92-.165 1.031 1.031 0 01-.474-.86V7z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M20 16a4 4 0 11-8 0 4 4 0 018 0z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16 19a3 3 0 100-6 3 3 0 000 6zm0 1a4 4 0 100-8 4 4 0 000 8z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgRelatedConceptsDuotone);
MemoForwardRef.displayName = "RelatedConcepts";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=RelatedConceptsDuotone.js.map