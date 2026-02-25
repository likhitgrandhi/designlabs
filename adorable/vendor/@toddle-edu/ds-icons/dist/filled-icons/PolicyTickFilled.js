import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgPolicyTickFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M47.726 6.722a9.375 9.375 0 014.548 0l31.25 7.813a9.375 9.375 0 017.101 9.095v18.037a53.125 53.125 0 01-32.692 49.038l-6.731 2.805c-.77.32-1.635.32-2.404 0l-6.73-2.805A53.125 53.125 0 019.374 41.667V23.63a9.375 9.375 0 017.101-9.095l31.25-7.813zM70.96 39.71a3.125 3.125 0 10-4.42-4.42L46.875 54.956 39.71 47.79a3.125 3.125 0 10-4.42 4.42l9.375 9.375a3.125 3.125 0 004.42 0L70.96 39.71z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPolicyTickFilled);
MemoForwardRef.displayName = "PolicyTick";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=PolicyTickFilled.js.map