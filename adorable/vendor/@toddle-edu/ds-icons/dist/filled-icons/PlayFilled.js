import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgPlayFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M25 87.91V12.09c0-2.497 2.782-3.986 4.858-2.601l56.867 37.91c1.855 1.238 1.855 3.964 0 5.201L29.858 90.511c-2.076 1.385-4.858-.104-4.858-2.6z" })));
});
const MemoForwardRef = React.memo(SvgPlayFilled);
MemoForwardRef.displayName = "Play";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=PlayFilled.js.map