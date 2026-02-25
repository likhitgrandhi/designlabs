import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgDashboardFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M87.5 25v50c0 6.904-5.596 12.5-12.5 12.5H25c-6.904 0-12.5-5.596-12.5-12.5V25c0-6.904 5.596-12.5 12.5-12.5h50c6.904 0 12.5 5.596 12.5 12.5zm-56.25 9.375c0-1.726 1.4-3.125 3.125-3.125h31.25a3.125 3.125 0 110 6.25h-31.25a3.125 3.125 0 01-3.125-3.125zM43.75 50c0-1.726 1.4-3.125 3.125-3.125h18.75a3.125 3.125 0 110 6.25h-18.75A3.125 3.125 0 0143.75 50zm0 15.625c0-1.726 1.4-3.125 3.125-3.125h18.75a3.125 3.125 0 110 6.25h-18.75a3.125 3.125 0 01-3.125-3.125zM31.25 50c0-1.726 1.4-3.125 3.125-3.125H37.5a3.125 3.125 0 110 6.25h-3.125A3.125 3.125 0 0131.25 50zm0 15.625c0-1.726 1.4-3.125 3.125-3.125H37.5a3.125 3.125 0 110 6.25h-3.125a3.125 3.125 0 01-3.125-3.125z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgDashboardFilled);
MemoForwardRef.displayName = "Dashboard";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=DashboardFilled.js.map