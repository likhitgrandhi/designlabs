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
const SvgFormsOfIntegrationDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", fillRule: "evenodd", d: "M24.667 10.583A2.167 2.167 0 1120.623 9.5h-3.54c-.598 0-1.083.485-1.083 1.083v3.54a2.167 2.167 0 100 3.754v3.54c0 .598.485 1.083 1.083 1.083h3.453a2.167 2.167 0 113.927 0h3.454c.598 0 1.083-.485 1.083-1.083V10.583c0-.598-.485-1.083-1.083-1.083h-3.54c.184.319.29.689.29 1.083z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M17.083 10a.583.583 0 00-.583.583v3.54a.5.5 0 01-.75.433 1.667 1.667 0 100 2.888.5.5 0 01.75.433v3.54c0 .322.261.583.583.583h2.783a2.667 2.667 0 115.268 0h2.783a.583.583 0 00.583-.583V10.583a.583.583 0 00-.583-.583h-2.814a2.667 2.667 0 11-5.205 0h-2.815zm-1.583.583C15.5 9.71 16.209 9 17.083 9h3.54a.5.5 0 01.433.75 1.667 1.667 0 102.888 0 .5.5 0 01.433-.75h3.54c.874 0 1.583.709 1.583 1.583v10.834c0 .874-.709 1.583-1.583 1.583h-3.453a.5.5 0 01-.453-.712 1.667 1.667 0 10-3.022 0 .5.5 0 01-.453.712h-3.453a1.583 1.583 0 01-1.583-1.583v-2.814a2.667 2.667 0 110-5.205v-2.815z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, fillRule: "evenodd", d: "M11.377 9.5a2.167 2.167 0 10-3.754 0h-3.54C3.485 9.5 3 9.985 3 10.583v10.834c0 .598.485 1.083 1.083 1.083h3.54a2.167 2.167 0 103.754 0h3.54c.598 0 1.083-.485 1.083-1.083v-3.54a2.167 2.167 0 110-3.754v-3.54c0-.598-.485-1.083-1.083-1.083h-3.54z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M9.5 6.75a1.667 1.667 0 00-1.444 2.5.5.5 0 01-.433.75h-3.54a.583.583 0 00-.583.583v10.834c0 .322.261.583.583.583h3.54a.5.5 0 01.433.75 1.667 1.667 0 102.888 0 .5.5 0 01.433-.75h3.54a.583.583 0 00.583-.583v-2.814a2.667 2.667 0 110-5.205v-2.815a.583.583 0 00-.583-.583h-3.54a.5.5 0 01-.433-.75A1.667 1.667 0 009.5 6.75zM6.833 8.417a2.667 2.667 0 115.27.583h2.814c.874 0 1.583.709 1.583 1.583v3.54a.5.5 0 01-.75.433 1.667 1.667 0 100 2.888.5.5 0 01.75.433v3.54c0 .874-.709 1.583-1.583 1.583h-2.814a2.667 2.667 0 11-5.205 0H4.082A1.583 1.583 0 012.5 21.417V10.583C2.5 9.71 3.209 9 4.083 9h2.814a2.674 2.674 0 01-.064-.583z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgFormsOfIntegrationDuotone);
MemoForwardRef.displayName = "FormsOfIntegration";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=FormsOfIntegrationDuotone.js.map