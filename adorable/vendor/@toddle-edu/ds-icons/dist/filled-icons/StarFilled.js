import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgStarFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M55.837 10.27c-2.129-5.36-9.545-5.36-11.674 0L35.24 32.74a.189.189 0 01-.052.078L12.04 34.761c-5.784.486-7.642 7.69-3.637 11.282L26.05 61.874c.015.013.04.043.057.098a.35.35 0 01.006.18l-5.391 23.67a6.481 6.481 0 002.377 6.644c1.899 1.445 4.675 1.844 7.099.294L50 80.093 69.802 92.76c2.424 1.55 5.2 1.151 7.1-.294a6.481 6.481 0 002.376-6.643l-5.391-23.671a.35.35 0 01.006-.18.219.219 0 01.057-.098l17.647-15.83c4.006-3.594 2.147-10.797-3.637-11.283l-23.147-1.943a.189.189 0 01-.052-.079L55.837 10.27z" })));
});
const MemoForwardRef = React.memo(SvgStarFilled);
MemoForwardRef.displayName = "Star";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=StarFilled.js.map