import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChevronDownCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M64.71 49.085a3.125 3.125 0 10-4.42-4.42L50 54.955l-10.29-10.29a3.125 3.125 0 10-4.42 4.42l12.5 12.5a3.125 3.125 0 004.42 0l12.5-12.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M50 6.25C25.837 6.25 6.25 25.837 6.25 50c0 24.162 19.587 43.75 43.75 43.75 24.162 0 43.75-19.588 43.75-43.75C93.75 25.837 74.162 6.25 50 6.25zM12.5 50c0-20.71 16.79-37.5 37.5-37.5S87.5 29.29 87.5 50 70.71 87.5 50 87.5 12.5 70.71 12.5 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgChevronDownCircleOutlined);
MemoForwardRef.displayName = "ChevronDownCircle";
export default withSystemIcon(MemoForwardRef, "SvgChevronDownCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChevronDownCircleOutlined.js.map