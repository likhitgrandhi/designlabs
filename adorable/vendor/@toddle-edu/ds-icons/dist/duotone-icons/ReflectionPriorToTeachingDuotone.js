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
const SvgReflectionPriorToTeachingDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M14.838 11.02c-1.207 1.543-1.68 3.416-1.741 4.532a.5.5 0 01-.022.12l-1.28 4.157a.299.299 0 00.286.386h.916a.5.5 0 01.5.5v2.396a2.694 2.694 0 002.694 2.695h1.198a.5.5 0 01.5.5V28.7c0 .165.134.3.299.3h7.892c.227 0 .41-.265.314-.49-.315-.744-.701-1.65-1.067-2.381-.263-.527-.282-1.096-.175-1.653.107-.553.342-1.124.625-1.69.276-.552.611-1.125.944-1.693l.026-.045c.344-.588.685-1.173.976-1.755.729-1.458.933-4.102-.015-6.426-.93-2.276-2.961-4.242-6.75-4.431-3.022-.152-4.933 1.066-6.12 2.584zm-.788-.616c1.375-1.757 3.59-3.135 6.958-2.966 4.197.21 6.558 2.436 7.625 5.052 1.048 2.567.853 5.514-.015 7.25a31.96 31.96 0 01-1.008 1.814l-.018.03c-.339.58-.66 1.129-.921 1.65-.267.534-.456 1.01-.537 1.431-.08.416-.048.746.088 1.018.382.764.78 1.7 1.093 2.438.368.869-.275 1.88-1.235 1.88h-7.892a1.299 1.299 0 01-1.299-1.3v-1.895h-.698a3.695 3.695 0 01-3.694-3.695v-1.896h-.416a1.299 1.299 0 01-1.24-1.68l1.26-4.1c.085-1.286.616-3.327 1.95-5.03z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M15.292 15.125a.5.5 0 01.5-.5h2.396a.5.5 0 110 1h-2.396a.5.5 0 01-.5-.5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M17.691 17.073a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" }),
        React.createElement("path", { fill: colorPair.light, d: "M8.438 19.215c-.71 1.419-2.394 1.95-3.813 1.241-1.419-.71-2.04-2.483-1.33-3.902.71-1.418 2.394-1.95 3.813-1.241 1.419.71 2.04 2.483 1.33 3.902z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M6.91 15.71c-1.207-.604-2.622-.15-3.219 1.043-.596 1.193-.075 2.703 1.132 3.307 1.207.603 2.622.15 3.219-1.043.596-1.193.075-2.704-1.132-3.307zm-4.012.646c.823-1.645 2.778-2.255 4.408-1.44 1.631.816 2.351 2.852 1.529 4.497-.823 1.645-2.778 2.255-4.408 1.44-1.631-.816-2.351-2.852-1.529-4.497z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M16.67 5.38l-4.642 3.44L11.341 3l5.33 2.38z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M11.079 2.643a.443.443 0 01.443-.048l5.33 2.38a.443.443 0 01.082.762l-4.642 3.44a.443.443 0 01-.704-.304l-.687-5.82a.443.443 0 01.178-.41zm1.3 5.366l3.418-2.533-3.924-1.753.506 4.286z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M4.148 8.696l.412 2.759a1 1 0 001.136.84l2.759-.411a1 1 0 00.84-1.137L8.885 7.99a1 1 0 00-1.137-.841L4.99 7.56a1 1 0 00-.841 1.136z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M5.762 12.735a1.443 1.443 0 01-1.64-1.215l-.413-2.758a1.443 1.443 0 011.215-1.64l2.758-.413a1.443 1.443 0 011.64 1.215l.413 2.758a1.443 1.443 0 01-1.215 1.64l-2.758.413zm-.764-1.346a.557.557 0 00.633.468l2.758-.412a.557.557 0 00.468-.632l-.412-2.758a.557.557 0 00-.632-.469l-2.758.412a.557.557 0 00-.469.633l.412 2.758z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgReflectionPriorToTeachingDuotone);
MemoForwardRef.displayName = "ReflectionPriorToTeaching";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ReflectionPriorToTeachingDuotone.js.map