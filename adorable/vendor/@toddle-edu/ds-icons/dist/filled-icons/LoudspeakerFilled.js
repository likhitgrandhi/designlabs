import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgLoudspeakerFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M14.933 25.627A3 3 0 0112 28h-2a3 3 0 01-3-3v-1.396l7.933 2.023zm10.31-19.941a3 3 0 013.751 2.72L29 8.59V23.41l-.006.183a3 3 0 01-3.75 2.72L17 24.164V7.835l8.243-2.15zM15 23.642l-8.757-2.285A3 3 0 014 18.455v-4.91a3 3 0 012.243-2.902L15 8.357v15.285z" })));
});
const MemoForwardRef = React.memo(SvgLoudspeakerFilled);
MemoForwardRef.displayName = "Loudspeaker";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=LoudspeakerFilled.js.map