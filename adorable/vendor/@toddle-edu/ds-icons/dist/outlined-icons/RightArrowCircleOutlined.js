import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgRightArrowCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M28.125 50c0-1.726 1.4-3.125 3.125-3.125h29.956L54.04 39.71a3.125 3.125 0 114.42-4.42l12.496 12.496.038.039A3.111 3.111 0 0171.875 50a3.115 3.115 0 01-.92 2.215L58.46 64.71a3.125 3.125 0 11-4.42-4.42l7.166-7.165H31.25A3.125 3.125 0 0128.125 50z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M93.75 50c0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50 6.25 25.837 25.837 6.25 50 6.25c24.162 0 43.75 19.587 43.75 43.75zM50 87.5c20.71 0 37.5-16.79 37.5-37.5S70.71 12.5 50 12.5 12.5 29.29 12.5 50 29.29 87.5 50 87.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgRightArrowCircleOutlined);
MemoForwardRef.displayName = "RightArrowCircle";
export default withSystemIcon(MemoForwardRef, "SvgRightArrowCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=RightArrowCircleOutlined.js.map