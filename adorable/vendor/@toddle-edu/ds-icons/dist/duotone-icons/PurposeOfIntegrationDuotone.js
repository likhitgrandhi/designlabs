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
const SvgPurposeOfIntegrationDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M11.5 26.5V25h1v1.5A1.5 1.5 0 0014 28h4a1.5 1.5 0 001.5-1.5V25h1v1.5A2.5 2.5 0 0118 29h-4a2.5 2.5 0 01-2.5-2.5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16 3c-4.317 0-9 2.86-9 8.5 0 2.868.938 4.595 1.94 5.879.334.427.66.788.976 1.139.18.2.358.397.532.601.454.532.871 1.097 1.037 1.76.119.475.138.978.154 1.413l.009.232c.023.514.07.919.237 1.252C12.18 24.367 13.012 25 16 25c2.988 0 3.82-.633 4.115-1.224.167-.333.214-.738.237-1.252l.01-.232c.015-.435.034-.938.153-1.413.156-.626.574-1.173 1.02-1.69.154-.178.312-.353.473-.532.334-.371.682-.757 1.034-1.213C24.05 16.14 25 14.368 25 11.5 25 5.86 20.317 3 16 3zM6 11.5C6 5.14 11.317 2 16 2s10 3.14 10 9.5c0 3.132-1.05 5.111-2.167 6.556-.374.484-.768.922-1.114 1.306-.153.17-.298.331-.427.48-.444.515-.713.905-.807 1.28-.091.364-.106.746-.123 1.182l-.011.266c-.023.517-.07 1.112-.341 1.654C20.43 25.383 19.012 26 16 26c-3.012 0-4.43-.617-5.01-1.776-.27-.542-.318-1.137-.341-1.654l-.011-.266c-.017-.436-.032-.817-.123-1.183-.106-.421-.386-.836-.827-1.352a29.18 29.18 0 00-.477-.538c-.333-.37-.708-.787-1.058-1.237C7.04 16.57 6 14.632 6 11.5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16 15.5a.5.5 0 01.5.5v10h-1V16a.5.5 0 01.5-.5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M19 14a3 3 0 11-6 0 3 3 0 016 0z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16 16a2 2 0 100-4 2 2 0 000 4zm0 1a3 3 0 100-6 3 3 0 000 6z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgPurposeOfIntegrationDuotone);
MemoForwardRef.displayName = "PurposeOfIntegration";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PurposeOfIntegrationDuotone.js.map