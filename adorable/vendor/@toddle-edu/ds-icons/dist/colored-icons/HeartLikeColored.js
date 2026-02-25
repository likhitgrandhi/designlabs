import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgHeartLikeColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#F76E88", d: "M10.204 4C5.67 4 2 7.683 2 12.22c0 2.037.74 3.903 1.965 5.34l.303.38a46.462 46.462 0 0010.35 9.577c.994.672 2.302.64 3.262-.078l.677-.506a48.003 48.003 0 008.595-8.287l.806-.999A8.202 8.202 0 0030 12.22C30 7.683 26.33 4 21.797 4c-2.265 0-4.314.92-5.797 2.404A8.171 8.171 0 0010.204 4z" })));
});
const MemoForwardRef = React.memo(SvgHeartLikeColored);
MemoForwardRef.displayName = "HeartLike";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=HeartLikeColored.js.map