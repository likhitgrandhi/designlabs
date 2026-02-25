import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgDiagnosticAssessmentColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#598006", d: "M7.02 23.34c3.7 0 7.82-2.12 7.82-7.08 0-5.32-4.12-7.08-7.82-7.08H3.5c-1.02 0-1.5.48-1.5 1.5v11.16c0 1.02.48 1.5 1.5 1.5h3.52zm-2.5-12h2.1c2.6 0 5.52.86 5.52 4.92 0 3.82-2.92 4.88-5.52 4.88h-2.1v-9.8zM26.525 22.54c.34.82.86.98 1.28.98.68 0 1.3-.48 1.3-1.3 0-.16-.02-.4-.16-.72l-5.06-11.3c-.48-1.06-1.1-1.2-1.58-1.2s-1.08.14-1.56 1.2l-5.1 11.34c-.14.32-.18.54-.18.74 0 .78.58 1.24 1.26 1.24.42 0 .94-.16 1.26-.96l1.02-2.46h6.5l1.02 2.44zm-4.24-10.28l2.34 5.68h-4.72l2.38-5.68z" })));
});
const MemoForwardRef = React.memo(SvgDiagnosticAssessmentColored);
MemoForwardRef.displayName = "DiagnosticAssessment";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=DiagnosticAssessmentColored.js.map