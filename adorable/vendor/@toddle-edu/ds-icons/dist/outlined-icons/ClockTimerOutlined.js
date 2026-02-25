import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgClockTimerOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M40.625 6.25h18.75a3.125 3.125 0 110 6.25h-18.75a3.125 3.125 0 110-6.25zM64.71 45.96l-12.5 12.5a3.125 3.125 0 11-4.42-4.42l12.5-12.5a3.125 3.125 0 114.42 4.42z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M12.5 56.25c0-20.71 16.79-37.5 37.5-37.5s37.5 16.79 37.5 37.5-16.79 37.5-37.5 37.5-37.5-16.79-37.5-37.5zM50 25c-17.259 0-31.25 13.991-31.25 31.25S32.741 87.5 50 87.5s31.25-13.991 31.25-31.25S67.259 25 50 25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgClockTimerOutlined);
MemoForwardRef.displayName = "ClockTimer";
export default withSystemIcon(MemoForwardRef, "SvgClockTimerOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ClockTimerOutlined.js.map