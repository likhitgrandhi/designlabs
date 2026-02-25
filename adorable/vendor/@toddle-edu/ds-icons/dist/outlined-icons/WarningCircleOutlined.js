import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgWarningCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M54.688 67.188a4.688 4.688 0 10-9.376 0 4.688 4.688 0 009.376 0zM50 28.125a3.125 3.125 0 00-3.125 3.125v21.875a3.125 3.125 0 106.25 0V31.25c0-1.726-1.4-3.125-3.125-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50C6.25 25.837 25.838 6.25 50 6.25S93.75 25.837 93.75 50c0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50zM50 12.5c-20.71 0-37.5 16.79-37.5 37.5S29.29 87.5 50 87.5 87.5 70.71 87.5 50 70.71 12.5 50 12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgWarningCircleOutlined);
MemoForwardRef.displayName = "WarningCircle";
export default withSystemIcon(MemoForwardRef, "SvgWarningCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=WarningCircleOutlined.js.map