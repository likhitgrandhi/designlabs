import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgCrownPremiumFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M54.42 12.5a6.25 6.25 0 00-8.84 0L28.125 29.956l-10.299-10.3c-4.165-4.164-11.252-.783-10.635 5.075l5.032 47.798a6.25 6.25 0 006.215 5.596h63.123a6.25 6.25 0 006.216-5.596l5.032-47.798c.616-5.858-6.47-9.239-10.635-5.074l-10.3 10.299L54.42 12.5zM56.25 50a6.25 6.25 0 11-12.5 0 6.25 6.25 0 0112.5 0z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M15.625 87.5c0-1.726 1.399-3.125 3.125-3.125h62.5a3.125 3.125 0 110 6.25h-62.5a3.125 3.125 0 01-3.125-3.125z" })));
});
const MemoForwardRef = React.memo(SvgCrownPremiumFilled);
MemoForwardRef.displayName = "CrownPremium";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=CrownPremiumFilled.js.map