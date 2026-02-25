import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCalendarClockOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M18.207 16.707a1 1 0 00-1.414-1.414l-1.5 1.5a1 1 0 001.414 1.414l1.5-1.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M9 17a7 7 0 1114 0 7 7 0 01-14 0zm7-5a5 5 0 100 10 5 5 0 000-10z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M10 2a1 1 0 011 1v1h10V3a1 1 0 112 0v1h1a5 5 0 015 5v16a5 5 0 01-5 5H8a5 5 0 01-5-5V9a5 5 0 015-5h1V3a1 1 0 011-1zm11 4v1a1 1 0 102 0V6h1a3 3 0 013 3v16a3 3 0 01-3 3H8a3 3 0 01-3-3V9a3 3 0 013-3h1v1a1 1 0 002 0V6h10z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCalendarClockOutlined);
MemoForwardRef.displayName = "CalendarClock";
export default withSystemIcon(MemoForwardRef, "SvgCalendarClockOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CalendarClockOutlined.js.map