import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgThumbsDownFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 101 100", ref: svgRef }, props),
        React.createElement("path", { d: "M16.5 12.5a9.375 9.375 0 00-9.375 9.375V50a9.375 9.375 0 009.375 9.375h3.125c1.726 0 3.125-1.4 3.125-3.125V15.625c0-1.726-1.4-3.125-3.125-3.125H16.5zM32.125 12.5A3.125 3.125 0 0029 15.625v40.643c0 1.522.37 3.02 1.079 4.367l14.906 28.32a3.125 3.125 0 002.765 1.67h3.125a9.375 9.375 0 009.375-9.375v-12.5h16.188c9.784 0 17.16-8.889 15.358-18.505l-4.688-25A15.625 15.625 0 0071.751 12.5H32.125z" })));
});
const MemoForwardRef = React.memo(SvgThumbsDownFilled);
MemoForwardRef.displayName = "ThumbsDown";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=ThumbsDownFilled.js.map