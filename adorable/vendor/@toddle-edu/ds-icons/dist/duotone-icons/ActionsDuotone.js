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
const SvgActionsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#F9F9F9", d: "M20 6a3 3 0 11-6 0 3 3 0 016 0zM11.877 28.436l2.123-8.8-.56-.367 1.762.756a2.732 2.732 0 011.655 2.511v4.107a1.357 1.357 0 002.715 0v-6.03c0-1.31-.693-2.52-1.822-3.184l-1.287-.757a1 1 0 01-.444-1.17l.497-1.536a1 1 0 011.355-.607l1.956.863c.543.24 1.141.326 1.73.25l1.954-.251a1.408 1.408 0 10-.385-2.79l-1.46.215a2.953 2.953 0 01-1.895-.359l-.45-.257a11.126 11.126 0 00-7.57-1.278l-.849.16c-.705.131-1.329.54-1.733 1.133l-2.282 3.357a1.73 1.73 0 102.881 1.912l1.66-2.564-.654 2.529a2 2 0 00.654 2.037L9.25 27.818a1.35 1.35 0 002.627.618z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M13.5 6a3.5 3.5 0 113.139 3.482c1.053.233 2.075.625 3.029 1.17l.352.202a2.453 2.453 0 001.574.297l1.46-.215a1.908 1.908 0 11.52 3.78l-1.953.252a3.757 3.757 0 01-1.996-.288l-1.956-.864a.5.5 0 00-.678.304l-.497 1.536a.5.5 0 00.222.585l1.288.757a4.194 4.194 0 012.067 3.615v6.03a1.857 1.857 0 11-3.714 0v-4.107c0-.892-.532-1.7-1.352-2.051l-.658-.282-1.99 8.353a1.84 1.84 0 11-3.58-.857l2.197-9.12a2.5 2.5 0 01-.684-2.426l.142-.55-.821.911a1.93 1.93 0 01-2.965-2.469l2.434-3.168c.407-.53.98-.91 1.627-1.077l.871-.227a10.813 10.813 0 014.46-.207A3.502 3.502 0 0113.5 6zM17 3.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zm-2.418 15.715l.003-.012-1.512-.635-.955-.41a1.5 1.5 0 01-.86-1.754l.655-2.529a.5.5 0 00-.856-.46l-2.189 2.43a.93.93 0 01-1.43-1.19l2.435-3.168a2.005 2.005 0 011.085-.72l.872-.226a9.814 9.814 0 017.341.98l.352.2a3.453 3.453 0 002.217.42l1.46-.215a.908.908 0 11.247 1.8l-1.954.25a2.755 2.755 0 01-1.464-.211l-1.956-.864a1.5 1.5 0 00-2.033.91l-.497 1.536a1.5 1.5 0 00.666 1.755l1.288.758a3.194 3.194 0 011.574 2.753v6.03a.857.857 0 11-1.714 0v-4.107c0-1.292-.77-2.46-1.958-2.97l-.817-.35zm-1.9.273l-.816-.342-2.117 8.787a.84.84 0 101.636.392l2.029-8.523-.732-.314z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgActionsDuotone);
MemoForwardRef.displayName = "Actions";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ActionsDuotone.js.map