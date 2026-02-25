import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgNotificationBellOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M18.75 40.625c0-17.259 13.991-31.25 31.25-31.25s31.25 13.991 31.25 31.25v31.25h3.125a3.125 3.125 0 110 6.25H65.31c-1.456 7.114-7.779 12.5-15.31 12.5-7.531 0-13.854-5.386-15.31-12.5H15.625a3.125 3.125 0 110-6.25h3.125v-31.25zm22.416 37.5c1.296 3.629 4.779 6.25 8.834 6.25s7.538-2.621 8.834-6.25H41.165zM75 40.625v31.25H25v-31.25c0-13.807 11.193-25 25-25s25 11.193 25 25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgNotificationBellOutlined);
MemoForwardRef.displayName = "NotificationBell";
export default withSystemIcon(MemoForwardRef, "SvgNotificationBellOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=NotificationBellOutlined.js.map