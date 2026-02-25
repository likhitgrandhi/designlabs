import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgPerformanceTasksColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#016273", d: "M8.352 11.96h1.84c1.56 0 3.06.3 3.06 1.98s-1.5 2.08-3.14 2.08h-1.76v-4.06zm-1.02-2.12c-1.02 0-1.5.48-1.5 1.5v11.42c0 1.2.84 1.42 1.26 1.42.42 0 1.26-.22 1.26-1.42v-4.62h1.94c3 0 5.5-1.08 5.5-4.2 0-2.96-2.1-4.1-5.34-4.1h-3.12zM17.501 9.84c-1.08 0-1.24.76-1.24 1.1 0 .34.16 1.1 1.24 1.1h3.28v10.72c0 1.2.84 1.42 1.26 1.42.42 0 1.26-.22 1.26-1.42V12.04h3.28c1.08 0 1.24-.76 1.24-1.1 0-.34-.16-1.1-1.24-1.1h-9.08z" })));
});
const MemoForwardRef = React.memo(SvgPerformanceTasksColored);
MemoForwardRef.displayName = "PerformanceTasks";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PerformanceTasksColored.js.map