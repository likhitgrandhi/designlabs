import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgSummativeAssessmentColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#23856D", d: "M6.08 20.78c-.34-.3-.64-.38-.9-.38-.68 0-1.18.54-1.18 1.18 0 .3.12.68.56 1.04.96.84 2.42 1.26 3.88 1.26 2.78 0 5.16-1.48 5.16-4.52 0-2.78-2.32-3.58-4.14-4.14-1.6-.5-2.7-.88-2.7-2.18 0-1.38 1.34-1.94 2.5-1.94.54 0 1.18.16 1.9.66.42.3.62.32.84.32.64 0 1.1-.5 1.1-1.1 0-.34-.12-.7-.62-1.06-.8-.6-1.98-.92-3.12-.92-2.54 0-5.16 1.28-5.16 4.16 0 2.64 1.86 3.48 3.58 4.02 1.78.56 3.26.98 3.26 2.46 0 1.52-1.38 2.1-2.56 2.1-.84 0-1.7-.34-2.4-.96zM25.864 22.72c.34.82.86.98 1.28.98.68 0 1.3-.48 1.3-1.3 0-.16-.02-.4-.16-.72l-5.06-11.3c-.48-1.06-1.1-1.2-1.58-1.2s-1.08.14-1.56 1.2l-5.1 11.34c-.14.32-.18.54-.18.74 0 .78.58 1.24 1.26 1.24.42 0 .94-.16 1.26-.96l1.02-2.46h6.5l1.02 2.44zm-4.24-10.28l2.34 5.68h-4.72l2.38-5.68z" })));
});
const MemoForwardRef = React.memo(SvgSummativeAssessmentColored);
MemoForwardRef.displayName = "SummativeAssessment";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SummativeAssessmentColored.js.map