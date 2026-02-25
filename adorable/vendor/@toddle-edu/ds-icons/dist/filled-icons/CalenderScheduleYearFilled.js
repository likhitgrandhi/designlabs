import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgCalenderScheduleYearFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M34.375 9.375a3.125 3.125 0 10-6.25 0V12.5H25c-8.63 0-15.625 6.996-15.625 15.625v3.125h81.25v-3.125c0-8.63-6.996-15.625-15.625-15.625h-3.125V9.375a3.125 3.125 0 10-6.25 0V12.5h-31.25V9.375zM90.625 37.5H9.375v40.625c0 8.63 6.996 15.625 15.625 15.625h50c8.63 0 15.625-6.996 15.625-15.625V37.5zM37.5 50a3.125 3.125 0 100 6.25h25a3.125 3.125 0 100-6.25h-25zm-3.125 21.875c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCalenderScheduleYearFilled);
MemoForwardRef.displayName = "CalenderScheduleYear";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=CalenderScheduleYearFilled.js.map