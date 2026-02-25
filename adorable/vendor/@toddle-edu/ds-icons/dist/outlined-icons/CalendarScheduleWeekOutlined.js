import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCalendarScheduleWeekOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 56.25A3.125 3.125 0 1050 50a3.125 3.125 0 000 6.25zM53.125 71.875a3.125 3.125 0 11-6.25 0 3.125 3.125 0 016.25 0zM34.375 56.25a3.125 3.125 0 100-6.25 3.125 3.125 0 000 6.25zM37.5 71.875a3.125 3.125 0 11-6.25 0 3.125 3.125 0 016.25 0zM65.625 56.25a3.125 3.125 0 100-6.25 3.125 3.125 0 000 6.25zM68.75 71.875a3.125 3.125 0 11-6.25 0 3.125 3.125 0 016.25 0z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M34.375 9.375a3.125 3.125 0 10-6.25 0V12.5H25c-8.63 0-15.625 6.996-15.625 15.625v50c0 8.63 6.996 15.625 15.625 15.625h50c8.63 0 15.625-6.996 15.625-15.625v-50c0-8.63-6.996-15.625-15.625-15.625h-3.125V9.375a3.125 3.125 0 10-6.25 0V12.5h-31.25V9.375zm31.25 12.5V18.75h-31.25v3.125a3.125 3.125 0 11-6.25 0V18.75H25a9.375 9.375 0 00-9.375 9.375v3.125h68.75v-3.125A9.375 9.375 0 0075 18.75h-3.125v3.125a3.125 3.125 0 11-6.25 0zM84.375 37.5h-68.75v40.625A9.375 9.375 0 0025 87.5h50a9.375 9.375 0 009.375-9.375V37.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCalendarScheduleWeekOutlined);
MemoForwardRef.displayName = "CalendarScheduleWeek";
export default withSystemIcon(MemoForwardRef, "SvgCalendarScheduleWeekOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CalendarScheduleWeekOutlined.js.map