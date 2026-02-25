import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCalendarCrossOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M11 3a1 1 0 10-2 0v1H8a5 5 0 00-5 5v16a5 5 0 005 5h16a5 5 0 005-5V9a5 5 0 00-5-5h-1V3a1 1 0 10-2 0v1H11V3zm10 4V6H11v1a1 1 0 11-2 0V6H8a3 3 0 00-3 3v1h22V9a3 3 0 00-3-3h-1v1a1 1 0 11-2 0zm6 5H5v13a3 3 0 003 3h16a3 3 0 003-3V12zm-2.293 9.707a1 1 0 00-1.414-1.414L22 21.586l-1.293-1.293a1 1 0 00-1.414 1.414L20.586 23l-1.293 1.293a1 1 0 001.414 1.414L22 24.414l1.293 1.293a1 1 0 001.414-1.414L23.414 23l1.293-1.293z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCalendarCrossOutlined);
MemoForwardRef.displayName = "CalendarCross";
export default withSystemIcon(MemoForwardRef, "SvgCalendarCrossOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CalendarCrossOutlined.js.map