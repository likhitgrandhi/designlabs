import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgHeartLikeFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M31.886 12.5C17.72 12.5 6.25 24.008 6.25 38.189a25.63 25.63 0 006.142 16.683l.945 1.188a145.194 145.194 0 0032.346 29.932 8.792 8.792 0 0010.192-.246l2.115-1.582A150.029 150.029 0 0084.85 58.27l2.52-3.121a25.633 25.633 0 006.38-16.96c0-14.18-11.47-25.688-25.636-25.688-7.075 0-13.48 2.874-18.114 7.511-4.635-4.637-11.039-7.511-18.114-7.511z" })));
});
const MemoForwardRef = React.memo(SvgHeartLikeFilled);
MemoForwardRef.displayName = "HeartLike";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=HeartLikeFilled.js.map