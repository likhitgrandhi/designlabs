import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBoxplotChartOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M11 12H7v7h4v-7zm-4-2a2 2 0 00-2 2v7a2 2 0 002 2h4a2 2 0 002-2v-7a2 2 0 00-2-2H7zM8 10V5h2v5H8z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M8 23v-3h2v3H8zM6 4a1 1 0 011-1h4a1 1 0 110 2H7a1 1 0 01-1-1zM6 24a1 1 0 011-1h4a1 1 0 110 2H7a1 1 0 01-1-1zM25 9h-4v11h4V9zm-4-2a2 2 0 00-2 2v11a2 2 0 002 2h4a2 2 0 002-2V9a2 2 0 00-2-2h-4z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M22 9V5h2v4h-2zM22 27v-5h2v5h-2zM20 4a1 1 0 011-1h4a1 1 0 110 2h-4a1 1 0 01-1-1zM20 28a1 1 0 011-1h4a1 1 0 110 2h-4a1 1 0 01-1-1z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgBoxplotChartOutlined);
MemoForwardRef.displayName = "BoxplotChart";
export default withSystemIcon(MemoForwardRef, "SvgBoxplotChartOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BoxplotChartOutlined.js.map