import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCalendarScheduleYearOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M34.375 53.125c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125zM37.5 68.75a3.125 3.125 0 100 6.25h25a3.125 3.125 0 100-6.25h-25z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M34.375 9.375a3.125 3.125 0 10-6.25 0V12.5H25c-8.63 0-15.625 6.996-15.625 15.625v50c0 8.63 6.996 15.625 15.625 15.625h50c8.63 0 15.625-6.996 15.625-15.625v-50c0-8.63-6.996-15.625-15.625-15.625h-3.125V9.375a3.125 3.125 0 10-6.25 0V12.5h-31.25V9.375zm31.25 12.5V18.75h-31.25v3.125a3.125 3.125 0 11-6.25 0V18.75H25a9.375 9.375 0 00-9.375 9.375v3.125h68.75v-3.125A9.375 9.375 0 0075 18.75h-3.125v3.125a3.125 3.125 0 11-6.25 0zM84.375 37.5h-68.75v40.625A9.375 9.375 0 0025 87.5h50a9.375 9.375 0 009.375-9.375V37.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCalendarScheduleYearOutlined);
MemoForwardRef.displayName = "CalendarScheduleYear";
export default withSystemIcon(MemoForwardRef, "SvgCalendarScheduleYearOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CalendarScheduleYearOutlined.js.map