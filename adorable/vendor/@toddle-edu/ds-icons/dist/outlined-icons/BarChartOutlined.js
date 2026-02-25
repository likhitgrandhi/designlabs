import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBarChartOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M30 27a1 1 0 01-1 1H7a5 5 0 01-5-5V5a1 1 0 112 0v18a3 3 0 003 3h22a1 1 0 011 1z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M7 15a1 1 0 011-1h17a1 1 0 110 2H8a1 1 0 01-1-1zM7 9a1 1 0 011-1h8a1 1 0 110 2H8a1 1 0 01-1-1zM7 21a1 1 0 011-1h11a1 1 0 110 2H8a1 1 0 01-1-1z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgBarChartOutlined);
MemoForwardRef.displayName = "BarChart";
export default withSystemIcon(MemoForwardRef, "SvgBarChartOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BarChartOutlined.js.map