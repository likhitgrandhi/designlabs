import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgCircleFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("circle", { cx: 50, cy: 50, r: 43.75 })));
});
const MemoForwardRef = React.memo(SvgCircleFilled);
MemoForwardRef.displayName = "Circle";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=CircleFilled.js.map