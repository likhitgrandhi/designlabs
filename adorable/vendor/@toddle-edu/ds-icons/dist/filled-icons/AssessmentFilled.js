import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgAssessmentFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M28.125 15.625A9.375 9.375 0 0137.5 6.25h25a9.375 9.375 0 019.375 9.375c6.904 0 12.5 5.596 12.5 12.5v50c0 6.904-5.596 12.5-12.5 12.5h-43.75c-6.904 0-12.5-5.596-12.5-12.5v-50c0-6.904 5.596-12.5 12.5-12.5zM62.5 12.5a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 110-6.25h25zM34.375 46.875c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125zm3.125 12.5a3.125 3.125 0 100 6.25h25a3.125 3.125 0 100-6.25h-25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgAssessmentFilled);
MemoForwardRef.displayName = "Assessment";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=AssessmentFilled.js.map