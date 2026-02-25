import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgClockFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50C6.25 25.837 25.837 6.25 50 6.25c24.162 0 43.75 19.587 43.75 43.75 0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50zm46.875-18.75a3.125 3.125 0 10-6.25 0V50c0 .829.33 1.624.915 2.21l12.5 12.5a3.125 3.125 0 104.42-4.42L53.125 48.706V31.25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgClockFilled);
MemoForwardRef.displayName = "Clock";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=ClockFilled.js.map