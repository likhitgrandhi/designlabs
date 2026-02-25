import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPieOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M93.75 50c0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50 6.25 25.837 25.837 6.25 50 6.25c24.162 0 43.75 19.587 43.75 43.75zm-40.625-7.544V12.628a37.335 37.335 0 0121.09 8.738l-21.09 21.09zm-6.25 7.547v37.369C27.627 85.784 12.5 69.658 12.5 50s15.127-35.784 34.375-37.372V50.004zm6.25 1.291l25.51-25.51A37.35 37.35 0 0187.5 50c0 19.658-15.126 35.784-34.375 37.372V51.294z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPieOutlined);
MemoForwardRef.displayName = "Pie";
export default withSystemIcon(MemoForwardRef, "SvgPieOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PieOutlined.js.map