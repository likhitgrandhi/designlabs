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
const SvgLearningStandardsDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M21.854 9.646a.5.5 0 010 .708l-5.793 5.792a1.5 1.5 0 01-2.122 0l-2.293-2.292a.5.5 0 01.708-.708l2.292 2.293a.5.5 0 00.708 0l5.792-5.793a.5.5 0 01.708 0z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M25.5 13.002c0-5.356-4.312-9.646-9.486-9.498H16c-5.198 0-9.5 4.155-9.5 9.498A9.468 9.468 0 0016 22.5c5.198 0 9.5-4.155 9.5-9.498zM15.993 2.504c5.76-.16 10.507 4.608 10.507 10.498C26.5 18.907 21.74 23.5 16 23.5c-5.906 0-10.5-4.76-10.5-10.498 0-5.903 4.756-10.494 10.493-10.498z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M4.928 25.542l3.457-5.987c.836 1.019 3.273 3.09 6.115 3.445l-3.509 6.046a.5.5 0 01-.904-.085l-1.171-3.325-3.463.648a.5.5 0 01-.525-.742z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M15.312 22.598l-3.888 6.7a1 1 0 01-1.809-.17l-1.028-2.922-3.042.57a1 1 0 01-1.05-1.484l3.818-6.612.458.558c.382.465 1.16 1.204 2.19 1.868 1.029.663 2.277 1.232 3.601 1.398l.75.094zm-6.835-2.203l-3.116 5.397 3.884-.727 1.314 3.73 3.149-5.426c-1.234-.274-2.36-.823-3.289-1.422a12.062 12.062 0 01-1.942-1.552z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M27.072 25.542l-3.457-5.987c-.836 1.019-3.273 3.09-6.115 3.445l3.509 6.046a.5.5 0 00.904-.085l1.171-3.325 3.463.648a.5.5 0 00.524-.742z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16.688 22.598l3.888 6.7a1 1 0 001.808-.17l1.03-2.922 3.04.57a1 1 0 001.05-1.484l-3.817-6.612-.458.558c-.383.465-1.16 1.204-2.19 1.868-1.029.663-2.277 1.232-3.601 1.398l-.75.094zm6.835-2.203l3.116 5.397-3.884-.727-1.314 3.73-3.149-5.426c1.234-.274 2.36-.823 3.289-1.422a12.057 12.057 0 001.942-1.552z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgLearningStandardsDuotone);
MemoForwardRef.displayName = "LearningStandards";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=LearningStandardsDuotone.js.map