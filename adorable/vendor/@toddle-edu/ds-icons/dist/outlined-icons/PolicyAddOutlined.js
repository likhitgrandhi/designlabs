import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPolicyAddOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50.758 12.786a3.125 3.125 0 00-1.516 0l-31.25 7.812a3.125 3.125 0 00-2.367 3.032v18.037a46.875 46.875 0 0028.846 43.269l6.73 2.804a3.125 3.125 0 11-2.403 5.77l-6.73-2.805A53.125 53.125 0 019.374 41.667V23.63a9.375 9.375 0 017.101-9.095l31.25-7.813a9.375 9.375 0 014.548 0l31.25 7.813a9.375 9.375 0 017.101 9.095v23.245a3.125 3.125 0 11-6.25 0V23.63a3.125 3.125 0 00-2.367-3.032l-31.25-7.812z" }),
        React.createElement("path", { d: "M56.25 75c0-1.726 1.4-3.125 3.125-3.125h12.5v-12.5a3.125 3.125 0 116.25 0v12.5h12.5a3.125 3.125 0 110 6.25h-12.5v12.5a3.125 3.125 0 11-6.25 0v-12.5h-12.5A3.125 3.125 0 0156.25 75z" })));
});
const MemoForwardRef = React.memo(SvgPolicyAddOutlined);
MemoForwardRef.displayName = "PolicyAdd";
export default withSystemIcon(MemoForwardRef, "SvgPolicyAddOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PolicyAddOutlined.js.map