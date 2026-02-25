import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPolicyTickAddOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M49.242 12.786a3.125 3.125 0 011.516 0l31.25 7.812a3.125 3.125 0 012.367 3.032v23.245a3.125 3.125 0 106.25 0V23.63a9.375 9.375 0 00-7.101-9.095l-31.25-7.813a9.375 9.375 0 00-4.548 0l-31.25 7.813a9.375 9.375 0 00-7.101 9.095v18.037a53.125 53.125 0 0032.692 49.038l6.731 2.805a3.125 3.125 0 102.404-5.77l-6.73-2.804a46.875 46.875 0 01-28.847-43.27V23.63c0-1.434.976-2.684 2.367-3.032l31.25-7.812z" }),
        React.createElement("path", { d: "M70.96 39.71a3.125 3.125 0 10-4.42-4.42L46.875 54.956 39.71 47.79a3.125 3.125 0 10-4.42 4.42l9.375 9.375a3.125 3.125 0 004.42 0L70.96 39.71zM56.25 75c0-1.726 1.4-3.125 3.125-3.125h12.5v-12.5a3.125 3.125 0 116.25 0v12.5h12.5a3.125 3.125 0 110 6.25h-12.5v12.5a3.125 3.125 0 11-6.25 0v-12.5h-12.5A3.125 3.125 0 0156.25 75z" })));
});
const MemoForwardRef = React.memo(SvgPolicyTickAddOutlined);
MemoForwardRef.displayName = "PolicyTickAdd";
export default withSystemIcon(MemoForwardRef, "SvgPolicyTickAddOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PolicyTickAddOutlined.js.map