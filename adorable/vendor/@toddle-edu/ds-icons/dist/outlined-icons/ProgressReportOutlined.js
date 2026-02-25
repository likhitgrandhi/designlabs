import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgProgressReportOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M27 8a3 3 0 00-3-3H8a3 3 0 00-3 3v16a3 3 0 003 3h16a3 3 0 003-3V8zm2 16a5 5 0 01-5 5H8a5 5 0 01-5-5V8a5 5 0 015-5h16a5 5 0 015 5v16z" }),
        React.createElement("path", { d: "M21.293 9.293a1 1 0 111.414 1.414l-6 6a1 1 0 01-1.414 0L13 14.414l-2.293 2.293a1 1 0 11-1.414-1.414l3-3 .076-.068a1 1 0 011.338.068L16 14.586l5.293-5.293z" }),
        React.createElement("path", { d: "M21 14v-3h-3a1 1 0 110-2h4a1 1 0 011 1v4a1 1 0 11-2 0zM23 22a1 1 0 110 2H9a1 1 0 110-2h14z" })));
});
const MemoForwardRef = React.memo(SvgProgressReportOutlined);
MemoForwardRef.displayName = "ProgressReport";
export default withSystemIcon(MemoForwardRef, "SvgProgressReportOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ProgressReportOutlined.js.map