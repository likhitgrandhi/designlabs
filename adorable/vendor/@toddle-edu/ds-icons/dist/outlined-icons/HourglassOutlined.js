import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHourglassOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M37.5 28.125a3.125 3.125 0 00-2.21 5.335l12.5 12.5a3.125 3.125 0 004.42 0l12.5-12.5a3.125 3.125 0 00-2.21-5.335h-25zM53.125 56.25a3.125 3.125 0 11-6.25 0 3.125 3.125 0 016.25 0zM50 71.875a3.125 3.125 0 100-6.25 3.125 3.125 0 000 6.25z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M15.625 9.375c0-1.726 1.4-3.125 3.125-3.125h62.5a3.125 3.125 0 110 6.25h-3.125v11.52c0 7.459-2.963 14.613-8.238 19.887L63.794 50l6.093 6.093a28.125 28.125 0 018.238 19.887V87.5h3.125a3.125 3.125 0 110 6.25h-62.5a3.125 3.125 0 110-6.25h3.125V75.98c0-7.459 2.963-14.613 8.238-19.887L36.206 50l-6.093-6.093a28.125 28.125 0 01-8.238-19.887V12.5H18.75a3.125 3.125 0 01-3.125-3.125zM71.875 87.5V75.98a21.875 21.875 0 00-6.407-15.468L54.956 50l10.512-10.512a21.875 21.875 0 006.407-15.468V12.5h-43.75v11.52a21.875 21.875 0 006.407 15.468L45.044 50 34.532 60.512a21.875 21.875 0 00-6.407 15.468V87.5h4.688a7.813 7.813 0 017.812-7.813h18.75a7.813 7.813 0 017.813 7.813h4.687z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgHourglassOutlined);
MemoForwardRef.displayName = "Hourglass";
export default withSystemIcon(MemoForwardRef, "SvgHourglassOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HourglassOutlined.js.map