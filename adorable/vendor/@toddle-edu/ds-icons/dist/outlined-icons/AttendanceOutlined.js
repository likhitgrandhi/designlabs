import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgAttendanceOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M8 4a3 3 0 00-3 3v18a3 3 0 003 3h16a3 3 0 003-3V7a3 3 0 00-3-3H8zM3 7a5 5 0 015-5h16a5 5 0 015 5v18a5 5 0 01-5 5H8a5 5 0 01-5-5V7z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M11.115 7.723c.513-1.23 2.257-1.23 2.77 0l2.038 4.892a1 1 0 01-1.846.77L12.5 9.6l-1.577 3.785a1 1 0 01-1.846-.77l2.038-4.892z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M10 12a1 1 0 011-1h3a1 1 0 110 2h-3a1 1 0 01-1-1zM12 19v1h.5a.5.5 0 000-1H12zm0 3h.5a2.5 2.5 0 000-5h-.75A1.75 1.75 0 0010 18.75V23a1 1 0 102 0v-1zM17 11a1 1 0 011-1h4a1 1 0 110 2h-4a1 1 0 01-1-1zM17 21a1 1 0 011-1h4a1 1 0 110 2h-4a1 1 0 01-1-1z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgAttendanceOutlined);
MemoForwardRef.displayName = "Attendance";
export default withSystemIcon(MemoForwardRef, "SvgAttendanceOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=AttendanceOutlined.js.map