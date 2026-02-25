import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgNotificationBellFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M18.75 40.625c0-17.259 13.991-31.25 31.25-31.25s31.25 13.991 31.25 31.25v31.25h3.125a3.125 3.125 0 110 6.25h-68.75a3.125 3.125 0 110-6.25h3.125v-31.25zM50 90.625c-5.09 0-9.627-2.46-12.483-6.25h24.966c-2.856 3.79-7.393 6.25-12.483 6.25z" })));
});
const MemoForwardRef = React.memo(SvgNotificationBellFilled);
MemoForwardRef.displayName = "NotificationBell";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=NotificationBellFilled.js.map