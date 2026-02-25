import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChevronRightCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M49.085 35.29a3.125 3.125 0 10-4.42 4.42L54.955 50l-10.29 10.29a3.125 3.125 0 104.42 4.42l12.5-12.5a3.125 3.125 0 000-4.42l-12.5-12.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M50 93.75c24.162 0 43.75-19.588 43.75-43.75C93.75 25.837 74.162 6.25 50 6.25 25.837 6.25 6.25 25.837 6.25 50c0 24.162 19.587 43.75 43.75 43.75zM87.5 50c0 20.71-16.79 37.5-37.5 37.5S12.5 70.71 12.5 50 29.29 12.5 50 12.5 87.5 29.29 87.5 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgChevronRightCircleOutlined);
MemoForwardRef.displayName = "ChevronRightCircle";
export default withSystemIcon(MemoForwardRef, "SvgChevronRightCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChevronRightCircleOutlined.js.map