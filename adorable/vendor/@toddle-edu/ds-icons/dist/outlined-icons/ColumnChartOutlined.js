import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgColumnChartOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M30 27a1 1 0 01-1 1H7a5 5 0 01-5-5V5a1 1 0 112 0v18a3 3 0 003 3h22a1 1 0 011 1z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M17 22a1 1 0 01-1-1V9a1 1 0 112 0v12a1 1 0 01-1 1zM10 22a1 1 0 01-1-1v-6a1 1 0 112 0v6a1 1 0 01-1 1zM24 22a1 1 0 01-1-1v-8a1 1 0 112 0v8a1 1 0 01-1 1z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgColumnChartOutlined);
MemoForwardRef.displayName = "ColumnChart";
export default withSystemIcon(MemoForwardRef, "SvgColumnChartOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ColumnChartOutlined.js.map