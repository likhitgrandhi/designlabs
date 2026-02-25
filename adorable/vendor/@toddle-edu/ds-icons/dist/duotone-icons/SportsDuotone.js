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
const SvgSportsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M11.22 21.588l1.323-.755a2.178 2.178 0 01-2.473-1.01l-1.624-2.816a3.265 3.265 0 01.869-4.243l3.77-2.828a2.177 2.177 0 00.304-3.206l-1.172-1.289a1.734 1.734 0 112.636-2.25l2.97 3.713a3 3 0 01-.222 3.995L16 12.5l9.308 14.386c.73 1.127-.08 2.614-1.423 2.614a1.695 1.695 0 01-1.39-.727L17.5 21.59 14 24l-3.494 4.804a1.69 1.69 0 01-1.367.696c-1.346 0-2.151-1.497-1.41-2.62l3.491-5.291z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M11.721 2.85a2.278 2.278 0 013.557.002l2.97 3.712a3.544 3.544 0 01-.262 4.72l-1.29 1.29 9.069 14.016c.963 1.49-.106 3.454-1.88 3.454-.733 0-1.42-.359-1.838-.96l-4.685-6.74-2.977 2.051-3.44 4.73c-.42.577-1.091.92-1.806.92-1.78 0-2.844-1.98-1.864-3.465l3.491-5.291a.54.54 0 01.061-.077A2.706 2.706 0 019.6 20.096l-1.625-2.817a3.809 3.809 0 011.014-4.95l3.77-2.828c.77-.578.877-1.693.229-2.405l-1.173-1.289a2.278 2.278 0 01-.093-2.957zm1.512 16.961l-.897.514a1.633 1.633 0 01-1.794-.773l-1.625-2.817a2.72 2.72 0 01.724-3.536l3.77-2.828a2.72 2.72 0 00.38-4.007l-1.172-1.29a1.19 1.19 0 111.809-1.543l2.97 3.712a2.456 2.456 0 01-.182 3.271l-1.601 1.602a.544.544 0 00-.072.68L24.85 27.18a1.15 1.15 0 01-1.91 1.281l-4.994-7.184a.544.544 0 00-.756-.138l-3.5 2.412a.543.543 0 00-.131.128l-3.494 4.804a1.146 1.146 0 01-1.883-1.305l3.42-5.182 1.155-.66c.238-.074.469-.181.686-.324l.853-.557a.544.544 0 00.161-.749l-2.235-3.5a.544.544 0 00-.917.586l1.928 3.018z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#fff", d: "M12 8.5a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M8.5 11a2.5 2.5 0 100-5 2.5 2.5 0 000 5zm0 1a3.5 3.5 0 100-7 3.5 3.5 0 000 7z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgSportsDuotone);
MemoForwardRef.displayName = "Sports";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SportsDuotone.js.map