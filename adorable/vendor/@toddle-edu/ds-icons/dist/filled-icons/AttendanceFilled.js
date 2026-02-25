import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgAttendanceFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M8 2a5 5 0 00-5 5v18a5 5 0 005 5h16a5 5 0 005-5V7a5 5 0 00-5-5H8zm3.116 5.723c.513-1.23 2.256-1.23 2.769 0l2.038 4.892a1 1 0 11-1.846.77l-.16-.385h-2.833l-.16.385a1 1 0 11-1.847-.77l2.039-4.892zM12.5 9.6l.584 1.4h-1.167l.583-1.4zM12 20v-1h.5a.5.5 0 010 1H12zm.5 2H12v1a1 1 0 01-2 0v-4.25c0-.966.784-1.75 1.75-1.75h.75a2.5 2.5 0 010 5zM18 11a1 1 0 011-1h3a1 1 0 010 2h-3a1 1 0 01-1-1zm1 9a1 1 0 000 2h3a1 1 0 000-2h-3z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgAttendanceFilled);
MemoForwardRef.displayName = "Attendance";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=AttendanceFilled.js.map