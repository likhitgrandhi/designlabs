import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgClockAlarmOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M24.085 7.165a3.125 3.125 0 010 4.42l-12.5 12.5a3.125 3.125 0 11-4.42-4.42l12.5-12.5a3.125 3.125 0 014.42 0zM53.125 34.375a3.125 3.125 0 10-6.25 0V50H37.5a3.125 3.125 0 100 6.25H50c1.726 0 3.125-1.4 3.125-3.125v-18.75z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M50 12.5c-22.437 0-40.625 18.188-40.625 40.625S27.563 93.75 50 93.75s40.625-18.188 40.625-40.625S72.437 12.5 50 12.5zM15.625 53.125C15.625 34.14 31.015 18.75 50 18.75s34.375 15.39 34.375 34.375S68.985 87.5 50 87.5 15.625 72.11 15.625 53.125z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M75.915 11.585a3.125 3.125 0 114.42-4.42l12.5 12.5a3.125 3.125 0 11-4.42 4.42l-12.5-12.5z" })));
});
const MemoForwardRef = React.memo(SvgClockAlarmOutlined);
MemoForwardRef.displayName = "ClockAlarm";
export default withSystemIcon(MemoForwardRef, "SvgClockAlarmOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ClockAlarmOutlined.js.map