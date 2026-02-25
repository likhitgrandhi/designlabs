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
const SvgTheoryofKnowledgeDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, d: "M3 7a4 4 0 014-4h18a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4V7z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M25 4H7a3 3 0 00-3 3v18a3 3 0 003 3h18a3 3 0 003-3V7a3 3 0 00-3-3zM7 3a4 4 0 00-4 4v18a4 4 0 004 4h18a4 4 0 004-4V7a4 4 0 00-4-4H7z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, d: "M6.256 12.92h4.71c.186 0 .313.047.38.14.073.093.11.193.11.3 0 .06-.01.12-.03.18a.421.421 0 01-.15.17.52.52 0 01-.31.08h-1.86v5.73c0 .207-.054.353-.16.44a.557.557 0 01-.34.12.544.544 0 01-.33-.12c-.107-.087-.16-.233-.16-.44v-5.73h-1.86c-.187 0-.317-.047-.39-.14a.493.493 0 01-.07-.47.361.361 0 01.14-.17.52.52 0 01.32-.09zM19.156 16.45c0 1.087-.356 1.98-1.07 2.68-.706.7-1.603 1.05-2.69 1.05-1.08 0-1.973-.35-2.68-1.05-.706-.7-1.06-1.593-1.06-2.68 0-1.093.35-1.983 1.05-2.67.707-.693 1.604-1.04 2.69-1.04 1.087 0 1.984.347 2.69 1.04.714.687 1.07 1.577 1.07 2.67zm-1.08 0c0-.8-.246-1.473-.74-2.02-.486-.547-1.133-.82-1.94-.82-.793 0-1.436.273-1.93.82-.493.547-.74 1.22-.74 2.02 0 .807.247 1.483.74 2.03.494.54 1.137.81 1.93.81.8 0 1.447-.27 1.94-.81.494-.547.74-1.223.74-2.03zM25.733 19.16c.133.133.2.277.2.43 0 .133-.047.25-.14.35a.488.488 0 01-.36.14c-.154 0-.297-.07-.43-.21l-3.49-3.53h-.02v3.18c0 .207-.054.353-.16.44a.544.544 0 01-.33.12.557.557 0 01-.34-.12c-.107-.087-.16-.233-.16-.44V13.4c0-.207.053-.35.16-.43a.53.53 0 01.34-.13c.113 0 .223.043.33.13.106.08.16.223.16.43v2.64h.02l3.32-3.01c.146-.127.283-.19.41-.19.133 0 .243.043.33.13a.39.39 0 01.14.31c0 .16-.07.3-.21.42l-2.88 2.46 3.11 3z" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgTheoryofKnowledgeDuotone);
MemoForwardRef.displayName = "TheoryofKnowledge";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=TheoryofKnowledgeDuotone.js.map