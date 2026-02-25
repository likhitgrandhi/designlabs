import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPolicyTickOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M70.96 39.71a3.125 3.125 0 10-4.42-4.42L46.875 54.956 39.71 47.79a3.125 3.125 0 10-4.42 4.42l9.375 9.375a3.125 3.125 0 004.42 0L70.96 39.71z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M52.274 6.722a9.375 9.375 0 00-4.548 0l-31.25 7.813a9.375 9.375 0 00-7.101 9.095v18.037a53.125 53.125 0 0032.692 49.038l6.731 2.805c.77.32 1.635.32 2.404 0l6.73-2.805a53.125 53.125 0 0032.693-49.038V23.63a9.375 9.375 0 00-7.101-9.095l-31.25-7.813zm-3.032 6.064a3.125 3.125 0 011.516 0l31.25 7.812a3.125 3.125 0 012.367 3.032v18.037a46.875 46.875 0 01-28.846 43.269L50 87.24l-5.529-2.304a46.875 46.875 0 01-28.846-43.27V23.63c0-1.434.976-2.684 2.367-3.032l31.25-7.812z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPolicyTickOutlined);
MemoForwardRef.displayName = "PolicyTick";
export default withSystemIcon(MemoForwardRef, "SvgPolicyTickOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PolicyTickOutlined.js.map