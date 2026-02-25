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
const SvgDanceDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: "#fff", d: "M18 5.5a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M14.5 8a2.5 2.5 0 100-5 2.5 2.5 0 000 5zm0 1a3.5 3.5 0 100-7 3.5 3.5 0 000 7z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M16.5 20l-2.598 8.225a.98.98 0 001.844.66L19.5 19.5l-3 .5z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M20.294 18.86l-4.178.697-2.69 8.518a1.48 1.48 0 002.785.995l4.083-10.21zm-1.588 1.28l-3.424 8.558a.48.48 0 01-.903-.322l2.505-7.933 1.822-.304z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M12.962 10.346l4.74-1.58a3 3 0 001.341-.908l3.949-4.667a1.436 1.436 0 012.23 1.81l-5.189 6.67a2 2 0 00.099 2.574l2.743 3.018a1 1 0 01-.497 1.643L18 20l2.49 7.885a1.241 1.241 0 01-2.318.878L14.5 20.5l-2.205.276a1 1 0 01-1.03-1.416l2.071-4.437a1 1 0 00-.906-1.423H6a1.5 1.5 0 010-3h6.013c.323 0 .643-.052.949-.154z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M24.75 3.457a.936.936 0 00-1.376.057l-3.949 4.667a3.5 3.5 0 01-1.565 1.06l-4.74 1.58c-.357.118-.73.18-1.107.18H6a1 1 0 100 2h6.43a1.5 1.5 0 011.36 2.133l-2.072 4.438a.5.5 0 00.515.707l2.2-.274 3.47-.496 4.354-1.088a.5.5 0 00.248-.822l-2.743-3.018a2.5 2.5 0 01-.124-3.216l5.189-6.671a.936.936 0 00-.077-1.237zm-7.1 17.098l-2.424.346 3.403 7.659a.741.741 0 001.384-.524l-2.362-7.481zm-3.456.487l-1.837.23a1.5 1.5 0 01-1.545-2.123l2.07-4.438a.5.5 0 00-.452-.71H6a2 2 0 010-4h6.013a2.5 2.5 0 00.79-.13l4.74-1.58a2.5 2.5 0 001.119-.756l3.948-4.666.382.322-.382-.322a1.936 1.936 0 013.006 2.439l-5.188 6.67a1.5 1.5 0 00.074 1.93l2.743 3.019a1.5 1.5 0 01-.746 2.464l-3.862.965 2.33 7.379a1.741 1.741 0 01-3.252 1.231l-3.521-7.924z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgDanceDuotone);
MemoForwardRef.displayName = "Dance";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=DanceDuotone.js.map