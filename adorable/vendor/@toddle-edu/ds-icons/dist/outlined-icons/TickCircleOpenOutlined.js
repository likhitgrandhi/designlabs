import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTickCircleOpenOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M12.5 50c0-20.71 16.79-37.5 37.5-37.5 2.983 0 5.88.348 8.657 1.003a3.125 3.125 0 001.436-6.082A43.864 43.864 0 0050 6.25C25.837 6.25 6.25 25.837 6.25 50c0 24.162 19.587 43.75 43.75 43.75 24.162 0 43.75-19.588 43.75-43.75a3.125 3.125 0 10-6.25 0c0 20.71-16.79 37.5-37.5 37.5S12.5 70.71 12.5 50z" }),
        React.createElement("path", { d: "M86.585 24.085a3.125 3.125 0 10-4.42-4.42L50 51.831 39.71 41.54a3.125 3.125 0 10-4.42 4.419l12.5 12.5a3.125 3.125 0 004.42 0l34.375-34.375z" })));
});
const MemoForwardRef = React.memo(SvgTickCircleOpenOutlined);
MemoForwardRef.displayName = "TickCircleOpen";
export default withSystemIcon(MemoForwardRef, "SvgTickCircleOpenOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TickCircleOpenOutlined.js.map