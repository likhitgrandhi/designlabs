import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCrownPremiumOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M37.5 50c0-6.904 5.596-12.5 12.5-12.5S62.5 43.096 62.5 50 56.904 62.5 50 62.5 37.5 56.904 37.5 50zM50 43.75a6.25 6.25 0 100 12.5 6.25 6.25 0 000-12.5z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M54.42 12.5a6.25 6.25 0 00-8.84 0L28.126 29.956l-10.299-10.3c-4.165-4.164-11.251-.783-10.635 5.075l5.032 47.798a6.25 6.25 0 006.215 5.596h63.124a6.25 6.25 0 006.215-5.596l5.032-47.798c.616-5.858-6.47-9.239-10.635-5.074l-10.3 10.299L54.42 12.5zM32.543 34.375L50 16.919l17.456 17.456a6.25 6.25 0 008.838 0l10.3-10.299-5.032 47.799H18.438l-5.031-47.799 10.299 10.299a6.25 6.25 0 008.838 0z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M15.625 87.5c0-1.726 1.4-3.125 3.125-3.125h62.5a3.125 3.125 0 110 6.25h-62.5a3.125 3.125 0 01-3.125-3.125z" })));
});
const MemoForwardRef = React.memo(SvgCrownPremiumOutlined);
MemoForwardRef.displayName = "CrownPremium";
export default withSystemIcon(MemoForwardRef, "SvgCrownPremiumOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CrownPremiumOutlined.js.map