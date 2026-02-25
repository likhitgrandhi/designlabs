import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgOngoingAssessmentColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#832BB1", d: "M17.22 16.4C17.22 11.86 14 9 9.58 9 5.22 9 2 11.86 2 16.4c0 4.42 3.22 7.48 7.58 7.48 4.42 0 7.64-3.06 7.64-7.48zm-2.74 0c0 3.02-1.98 5.22-4.88 5.22-2.88 0-4.86-2.2-4.86-5.22 0-2.92 1.94-5.18 4.86-5.18 2.94 0 4.88 2.26 4.88 5.18zM28.041 22.72c.34.82.86.98 1.28.98.68 0 1.3-.48 1.3-1.3 0-.16-.02-.4-.16-.72l-5.06-11.3c-.48-1.06-1.1-1.2-1.58-1.2s-1.08.14-1.56 1.2l-5.1 11.34c-.14.32-.18.54-.18.74 0 .78.58 1.24 1.26 1.24.42 0 .94-.16 1.26-.96l1.02-2.46h6.5l1.02 2.44zm-4.24-10.28l2.34 5.68h-4.72l2.38-5.68z" })));
});
const MemoForwardRef = React.memo(SvgOngoingAssessmentColored);
MemoForwardRef.displayName = "OngoingAssessment";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=OngoingAssessmentColored.js.map