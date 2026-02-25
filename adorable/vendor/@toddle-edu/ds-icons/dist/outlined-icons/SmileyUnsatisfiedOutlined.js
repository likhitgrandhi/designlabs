import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSmileyUnsatisfiedOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M32.715 65.988a3.125 3.125 0 11-5.41-3.13C31.831 55.035 40.298 49.76 50 49.76s18.169 5.275 22.695 13.098a3.125 3.125 0 11-5.41 3.13C63.83 60.016 57.38 56.01 50 56.01s-13.83 4.006-17.285 9.978z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M50 6.25C25.837 6.25 6.25 25.837 6.25 50c0 24.162 19.587 43.75 43.75 43.75 24.162 0 43.75-19.588 43.75-43.75C93.75 25.837 74.162 6.25 50 6.25zM12.5 50c0-20.71 16.79-37.5 37.5-37.5S87.5 29.29 87.5 50 70.71 87.5 50 87.5 12.5 70.71 12.5 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSmileyUnsatisfiedOutlined);
MemoForwardRef.displayName = "SmileyUnsatisfied";
export default withSystemIcon(MemoForwardRef, "SvgSmileyUnsatisfiedOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SmileyUnsatisfiedOutlined.js.map