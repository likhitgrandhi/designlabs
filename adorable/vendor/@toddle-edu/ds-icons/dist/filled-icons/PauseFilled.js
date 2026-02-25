import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgPauseFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M27.541 9.375c-3.451 0-6.25 3.031-6.25 6.77v67.71c0 3.739 2.799 6.77 6.25 6.77 3.452 0 6.25-3.031 6.25-6.77v-67.71c0-3.739-2.798-6.77-6.25-6.77zM71.291 9.375c-3.451 0-6.25 3.031-6.25 6.77v67.71c0 3.739 2.799 6.77 6.25 6.77 3.452 0 6.25-3.031 6.25-6.77v-67.71c0-3.739-2.798-6.77-6.25-6.77z" })));
});
const MemoForwardRef = React.memo(SvgPauseFilled);
MemoForwardRef.displayName = "Pause";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=PauseFilled.js.map