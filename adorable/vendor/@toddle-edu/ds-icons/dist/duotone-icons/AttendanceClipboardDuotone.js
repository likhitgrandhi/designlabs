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
const SvgAttendanceClipboardDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", d: "M27 25V9a4 4 0 00-4-4H9a4 4 0 00-4 4v16a4 4 0 004 4h14a4 4 0 004-4z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M9 5.5A3.5 3.5 0 005.5 9v16A3.5 3.5 0 009 28.5h14a3.5 3.5 0 003.5-3.5V9A3.5 3.5 0 0023 5.5H9zM4.5 9A4.5 4.5 0 019 4.5h14A4.5 4.5 0 0127.5 9v16a4.5 4.5 0 01-4.5 4.5H9A4.5 4.5 0 014.5 25V9z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M13.876 15.76l-.488-1.152h-2.8l-.488 1.16c-.085.197-.213.296-.384.296a.425.425 0 01-.288-.104.352.352 0 01-.12-.28c0-.07.022-.15.064-.24l2.128-4.768c.118-.267.288-.4.512-.4.219 0 .39.133.512.4l2.104 4.752a.601.601 0 01.056.24c0 .117-.04.213-.12.288a.407.407 0 01-.288.112c-.181 0-.314-.101-.4-.304zm-1.88-4.48l-1.112 2.632H13.1l-1.104-2.632zM11.101 19.008v1.832h.84c.88 0 1.32-.31 1.32-.928 0-.603-.435-.904-1.304-.904h-.856zm-.32-.672h1.256c.635 0 1.13.13 1.488.392.357.256.536.65.536 1.184 0 .544-.19.947-.568 1.208-.373.261-.872.392-1.496.392h-.896v2.104c0 .165-.043.283-.128.352a.435.435 0 01-.264.096.446.446 0 01-.272-.096c-.085-.07-.128-.187-.128-.352v-4.808c0-.315.157-.472.472-.472z" }),
        React.createElement("path", { fill: colorPair.light, d: "M10 5a2 2 0 012-2h8a2 2 0 110 4h-8a2 2 0 01-2-2z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M9.5 5A2.5 2.5 0 0112 2.5h8a2.5 2.5 0 010 5h-8A2.5 2.5 0 019.5 5zM12 3.5a1.5 1.5 0 000 3h8a1.5 1.5 0 000-3h-8zM16.5 13.495a.5.5 0 01.5-.5h5a.5.5 0 110 1h-5a.5.5 0 01-.5-.5zM16.5 21.5a.5.5 0 01.5-.5h5a.5.5 0 110 1h-5a.5.5 0 01-.5-.5z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgAttendanceClipboardDuotone);
MemoForwardRef.displayName = "AttendanceClipboard";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=AttendanceClipboardDuotone.js.map