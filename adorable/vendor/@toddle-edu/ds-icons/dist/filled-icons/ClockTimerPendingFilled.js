import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgClockTimerPendingFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 6.25C25.837 6.25 6.25 25.837 6.25 50c0 24.162 19.587 43.75 43.75 43.75 24.162 0 43.75-19.588 43.75-43.75C93.75 25.837 74.162 6.25 50 6.25zM12.5 50c0-20.71 16.79-37.5 37.5-37.5V50L23.483 76.516C16.697 69.73 12.5 60.356 12.5 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgClockTimerPendingFilled);
MemoForwardRef.displayName = "ClockTimerPending";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=ClockTimerPendingFilled.js.map