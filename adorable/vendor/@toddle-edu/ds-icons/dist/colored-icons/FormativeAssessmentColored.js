import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgFormativeAssessmentColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#C28200", d: "M7.52 17.38h5.22c1.06 0 1.2-.74 1.2-1.06 0-.32-.14-1.06-1.2-1.06H7.52v-3.88h5.56c1.08 0 1.24-.76 1.24-1.1 0-.34-.16-1.1-1.24-1.1H6.5c-1.02 0-1.5.48-1.5 1.5V22.1c0 1.2.84 1.42 1.26 1.42.42 0 1.26-.22 1.26-1.42v-4.72zM25.13 22.54c.34.82.86.98 1.28.98.68 0 1.3-.48 1.3-1.3 0-.16-.02-.4-.16-.72l-5.06-11.3c-.48-1.06-1.1-1.2-1.58-1.2s-1.08.14-1.56 1.2l-5.1 11.34c-.14.32-.18.54-.18.74 0 .78.58 1.24 1.26 1.24.42 0 .94-.16 1.26-.96l1.02-2.46h6.5l1.02 2.44zm-4.24-10.28l2.34 5.68h-4.72l2.38-5.68z" })));
});
const MemoForwardRef = React.memo(SvgFormativeAssessmentColored);
MemoForwardRef.displayName = "FormativeAssessment";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=FormativeAssessmentColored.js.map