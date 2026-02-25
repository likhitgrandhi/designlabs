import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgAttendanceColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#FB3", fillRule: "evenodd", d: "M9.117 12.5l2.106-4.626c.157-.35.36-.573.58-.707.22-.133.44-.167.619-.167.177 0 .396.025.614.157.219.132.416.357.577.718l2.09 4.611c.083.199.105.378.105.492 0 .62-.473.974-.965.974a.962.962 0 01-.512-.136c-.18-.111-.336-.295-.448-.575l-.255-.63h-2.476l-.264.642c-.112.27-.265.449-.44.56a.93.93 0 01-.501.139.967.967 0 01-.657-.246.917.917 0 01-.29-.692c0-.145.024-.298.115-.51l.002-.005zm2.704-1.522l.573-1.388.567 1.388h-1.14zM10 22.888c0 .422.153.7.371.868a1.01 1.01 0 001.199 0c.216-.168.369-.446.369-.868v-1.429h.565c.688 0 1.365-.136 1.877-.485.522-.356.852-.92.852-1.722 0-.787-.3-1.343-.81-1.693-.497-.34-1.167-.469-1.883-.469h-1.458c-.328 0-.61.076-.809.273-.197.198-.273.48-.273.809v4.716zm3.294-3.627c0 .229-.094.357-.237.44-.16.092-.396.134-.67.134h-.448v-1.103h.475c.268 0 .497.03.653.112a.402.402 0 01.164.148.51.51 0 01.063.269z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#FB3", d: "M17 11a1 1 0 011-1h4a1 1 0 110 2h-4a1 1 0 01-1-1zM18 20a1 1 0 100 2h4a1 1 0 100-2h-4z" }),
        React.createElement("path", { fill: "#FB3", fillRule: "evenodd", d: "M4 7a5 5 0 015-5h14a5 5 0 015 5v18a5 5 0 01-5 5H9a5 5 0 01-5-5V7zm5-3a3 3 0 00-3 3v18a3 3 0 003 3h14a3 3 0 003-3V7a3 3 0 00-3-3H9z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgAttendanceColored);
MemoForwardRef.displayName = "Attendance";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=AttendanceColored.js.map