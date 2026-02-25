import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLineChartOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M4.074 5v18c0 1.657 1.393 3 3.111 3h21.778c.573 0 1.037.448 1.037 1s-.464 1-1.037 1H7.185C4.321 28 2 25.761 2 23V5c0-.552.464-1 1.037-1s1.037.448 1.037 1z" }),
        React.createElement("path", { d: "M27.293 8.293a1 1 0 111.414 1.414l-9 9a1 1 0 01-1.414 0l-4.354-4.355L8.64 18.77a1.001 1.001 0 01-1.282-1.538l6-5a1 1 0 011.348.062L19 16.586l8.293-8.293z" })));
});
const MemoForwardRef = React.memo(SvgLineChartOutlined);
MemoForwardRef.displayName = "LineChart";
export default withSystemIcon(MemoForwardRef, "SvgLineChartOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LineChartOutlined.js.map