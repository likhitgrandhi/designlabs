import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgCalendarDayColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { stroke: "#FFAB00", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M29 16V7a2 2 0 00-2-2H5a2 2 0 00-2 2v16a4 4 0 004 4h11" }),
        React.createElement("path", { fill: "#FFDF99", stroke: "#FFAB00", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M17.414 16.586L27.586 6.414A.828.828 0 0027 5H5a.828.828 0 00-.586 1.414l10.172 10.172a2 2 0 002.828 0z" }),
        React.createElement("circle", { cx: 25, cy: 23, r: 4, fill: "#FFDF99", stroke: "#FFAB00", strokeWidth: 2 })));
});
const MemoForwardRef = React.memo(SvgCalendarDayColored);
MemoForwardRef.displayName = "CalendarDay";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=CalendarDayColored.js.map