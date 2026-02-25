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
const SvgGlobalContextDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16 28c6.627 0 12-5.372 12-12 0-6.627-5.373-12-12-12S4 9.373 4 16c0 6.628 5.373 12 12 12zm0 1c7.18 0 13-5.82 13-13S23.18 3 16 3 3 8.82 3 16s5.82 13 13 13z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M16 9.333c3.6 0 6.833-1.666 8-3-1-1.11-4.663-2.833-8-2.833-3.337 0-7 1.944-8 2.833 1.167 1.334 4.4 3 8 3z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M23.279 6.349c-.54-.427-1.45-.94-2.585-1.383C19.276 4.412 17.59 4 16 4c-1.58 0-3.263.463-4.687 1.046-1.09.446-1.991.948-2.555 1.335.57.5 1.44 1.041 2.521 1.49 1.353.562 2.996.962 4.721.962s3.368-.4 4.72-.962c1.106-.459 1.99-1.014 2.559-1.522zm-2.175 2.446C19.648 9.4 17.875 9.833 16 9.833s-3.648-.433-5.104-1.038c-1.447-.6-2.621-1.389-3.272-2.133l-.327-.373.37-.33c.56-.496 1.783-1.23 3.267-1.838C12.426 3.509 14.244 3 16 3c1.747 0 3.56.45 5.058 1.034 1.48.578 2.734 1.32 3.314 1.965l.297.33-.293.333c-.65.744-1.826 1.532-3.272 2.133z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M16 22.666c3.6 0 6.833 1.667 8 3-1 1.111-4.663 2.834-8 2.834-3.337 0-7-1.945-8-2.834 1.167-1.333 4.4-3 8-3z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M23.279 25.651c-.54.426-1.45.94-2.585 1.383C19.276 27.588 17.59 28 16 28c-1.58 0-3.263-.463-4.687-1.046-1.09-.447-1.991-.948-2.555-1.336.57-.499 1.44-1.04 2.521-1.49 1.353-.562 2.996-.962 4.721-.962s3.368.4 4.72.962c1.106.46 1.99 1.015 2.559 1.523zm-2.175-2.446c-1.456-.605-3.229-1.039-5.104-1.039s-3.648.434-5.104 1.039c-1.447.6-2.621 1.388-3.272 2.132l-.327.373.37.33c.56.497 1.783 1.231 3.267 1.84C12.426 28.49 14.244 29 16 29c1.747 0 3.56-.45 5.058-1.035 1.48-.577 2.734-1.32 3.314-1.964l.297-.33-.293-.334c-.65-.744-1.826-1.532-3.272-2.132z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16 28c6.627 0 12-5.372 12-12 0-6.627-5.373-12-12-12S4 9.373 4 16c0 6.628 5.373 12 12 12zm0 1c7.18 0 13-5.82 13-13S23.18 3 16 3 3 8.82 3 16s5.82 13 13 13z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M28.5 16.5h-25v-1h25v1z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M19.257 7.832C19.629 10.068 20 13.038 20 16c0 2.962-.37 5.933-.743 8.168a60.27 60.27 0 01-.68 3.449l-.046.197-.012.05-.003.011-.001.004L19 28l.485.121.001-.005.004-.014.013-.053a29.851 29.851 0 00.22-.976c.142-.662.331-1.607.52-2.74.378-2.265.757-5.295.757-8.333 0-3.038-.38-6.067-.757-8.332a61.48 61.48 0 00-.692-3.512 29.033 29.033 0 00-.061-.258l-.004-.014v-.005L19 4l-.485.121v.004l.004.012.012.05a30.718 30.718 0 01.215.949c.139.65.325 1.58.51 2.696zM12.243 7.832c-.372 2.236-.743 5.206-.743 8.168 0 2.962.37 5.933.743 8.168a60.27 60.27 0 00.68 3.449l.046.197.012.05.003.011.001.004L12.5 28l-.485.121-.001-.005-.004-.014-.013-.053a29.851 29.851 0 01-.22-.976 61.496 61.496 0 01-.52-2.74c-.378-2.265-.757-5.295-.757-8.333 0-3.038.38-6.067.757-8.332a61.48 61.48 0 01.692-3.512 29.033 29.033 0 01.061-.258l.004-.014v-.005L12.5 4l.485.121v.004l-.004.012-.012.05a30.718 30.718 0 00-.214.949c-.14.65-.326 1.58-.512 2.696z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgGlobalContextDuotone);
MemoForwardRef.displayName = "GlobalContext";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=GlobalContextDuotone.js.map