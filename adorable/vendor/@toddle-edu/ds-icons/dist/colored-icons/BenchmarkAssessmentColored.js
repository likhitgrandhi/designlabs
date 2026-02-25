import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgBenchmarkAssessmentColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#008392", d: "M5.52 11.26h2.02c1.9 0 2.8.5 2.8 1.76 0 1.22-.9 1.92-2.58 1.92H5.52v-3.68zm0 5.84h2.36c2.04 0 3.06.52 3.06 2 0 1.86-1.86 2.12-3.16 2.12H5.52V17.1zm2.58 6.24c2.68 0 5.36-1.04 5.36-4.12 0-1.9-1.28-3.1-3.06-3.34v-.04c1.46-.44 2.46-1.5 2.46-3.1 0-2.58-2.2-3.56-4.34-3.56H4.5c-1.02 0-1.5.48-1.5 1.5v11.16c0 1.02.48 1.5 1.5 1.5h3.6zM25.69 22.54c.34.82.86.98 1.28.98.68 0 1.3-.48 1.3-1.3 0-.16-.02-.4-.16-.72l-5.06-11.3c-.48-1.06-1.1-1.2-1.58-1.2s-1.08.14-1.56 1.2l-5.1 11.34c-.14.32-.18.54-.18.74 0 .78.58 1.24 1.26 1.24.42 0 .94-.16 1.26-.96l1.02-2.46h6.5l1.02 2.44zm-4.24-10.28l2.34 5.68h-4.72l2.38-5.68z" })));
});
const MemoForwardRef = React.memo(SvgBenchmarkAssessmentColored);
MemoForwardRef.displayName = "BenchmarkAssessment";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=BenchmarkAssessmentColored.js.map