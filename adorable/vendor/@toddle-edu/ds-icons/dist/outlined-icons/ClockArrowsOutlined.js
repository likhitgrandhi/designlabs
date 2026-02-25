import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgClockArrowsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M27.751 13.611c.546-.11.902-.645.75-1.18a13 13 0 00-25.178.689c-.123.543.262 1.057.813 1.137.55.081 1.058-.301 1.19-.843a10.983 10.983 0 0121.191-.58c.16.534.689.888 1.234.777z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M24.125 12.143a1 1 0 00.392 1.358l2.625 1.45a1 1 0 001.36-.39l1.45-2.627a1 1 0 10-1.75-.967l-.968 1.75-1.75-.966a1 1 0 00-1.36.392z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M27.755 18.371c.546.11.903.644.75 1.18a13 13 0 01-24.83.582c-.178-.528.154-1.078.694-1.213.54-.136 1.084.194 1.268.72a10.984 10.984 0 0020.885-.49c.16-.534.687-.889 1.233-.779z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M7.81 19.437a1 1 0 00-.573-1.292l-2.8-1.078a1 1 0 00-1.292.574l-1.078 2.8a1 1 0 101.866.718l.719-1.866 1.866.718a1 1 0 001.293-.574z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M17 10a1 1 0 10-2 0v6a1 1 0 00.293.707l4 4a1 1 0 001.414-1.414L17 15.586V10z" })));
});
const MemoForwardRef = React.memo(SvgClockArrowsOutlined);
MemoForwardRef.displayName = "ClockArrows";
export default withSystemIcon(MemoForwardRef, "SvgClockArrowsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ClockArrowsOutlined.js.map