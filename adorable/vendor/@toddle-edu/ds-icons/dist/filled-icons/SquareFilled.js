import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgSquareFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("rect", { width: 75, height: 75, x: 12.5, y: 12.5, rx: 12.5 })));
});
const MemoForwardRef = React.memo(SvgSquareFilled);
MemoForwardRef.displayName = "Square";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=SquareFilled.js.map