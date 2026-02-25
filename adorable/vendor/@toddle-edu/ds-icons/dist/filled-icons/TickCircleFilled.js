import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgTickCircleFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50C6.25 25.837 25.837 6.25 50 6.25c24.162 0 43.75 19.587 43.75 43.75 0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50zm64.71-10.29a3.125 3.125 0 10-4.42-4.42L43.75 58.08 33.46 47.79a3.125 3.125 0 10-4.42 4.42l12.5 12.5a3.125 3.125 0 004.42 0l25-25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTickCircleFilled);
MemoForwardRef.displayName = "TickCircle";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=TickCircleFilled.js.map