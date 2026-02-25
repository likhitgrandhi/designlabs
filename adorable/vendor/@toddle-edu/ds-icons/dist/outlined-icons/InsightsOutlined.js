import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgInsightsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M81.25 9.375c1.726 0 3.125 1.4 3.125 3.125v75a3.125 3.125 0 11-6.25 0v-75c0-1.726 1.4-3.125 3.125-3.125zM50 29.829c1.726 0 3.125 1.4 3.125 3.126V87.5a3.125 3.125 0 11-6.25 0V32.955c0-1.726 1.4-3.125 3.125-3.125zM18.75 50.284c1.726 0 3.125 1.4 3.125 3.125V87.5a3.125 3.125 0 11-6.25 0V53.41c0-1.727 1.4-3.126 3.125-3.126z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgInsightsOutlined);
MemoForwardRef.displayName = "Insights";
export default withSystemIcon(MemoForwardRef, "SvgInsightsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=InsightsOutlined.js.map