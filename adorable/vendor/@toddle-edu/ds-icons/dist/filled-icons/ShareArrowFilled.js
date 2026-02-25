import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgShareArrowFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M18.707 4.293A1 1 0 0017 5v6h-2C7.82 11 2 16.82 2 24a1 1 0 102 0 3 3 0 013-3h10v6a1 1 0 001.707.707l11-11a1 1 0 000-1.414l-11-11z" })));
});
const MemoForwardRef = React.memo(SvgShareArrowFilled);
MemoForwardRef.displayName = "ShareArrow";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=ShareArrowFilled.js.map