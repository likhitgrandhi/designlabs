import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgCalendarFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M34.375 9.375a3.125 3.125 0 10-6.25 0V12.5H25c-8.63 0-15.625 6.996-15.625 15.625v3.125h81.25v-3.125c0-8.63-6.996-15.625-15.625-15.625h-3.125V9.375a3.125 3.125 0 10-6.25 0V12.5h-31.25V9.375zM90.625 37.5H9.375v40.625c0 8.63 6.996 15.625 15.625 15.625h50c8.63 0 15.625-6.996 15.625-15.625V37.5z" })));
});
const MemoForwardRef = React.memo(SvgCalendarFilled);
MemoForwardRef.displayName = "Calendar";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=CalendarFilled.js.map