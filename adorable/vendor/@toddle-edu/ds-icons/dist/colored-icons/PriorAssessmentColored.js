import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgPriorAssessmentColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#B04464", d: "M6.52 11.3h1.84c1.56 0 3.06.3 3.06 1.98s-1.5 2.08-3.14 2.08H6.52V11.3zM5.5 9.18c-1.02 0-1.5.48-1.5 1.5V22.1c0 1.2.84 1.42 1.26 1.42.42 0 1.26-.22 1.26-1.42v-4.62h1.94c3 0 5.5-1.08 5.5-4.2 0-2.96-2.1-4.1-5.34-4.1H5.5zM24.756 22.54c.34.82.86.98 1.28.98.68 0 1.3-.48 1.3-1.3 0-.16-.02-.4-.16-.72l-5.06-11.3c-.48-1.06-1.1-1.2-1.58-1.2s-1.08.14-1.56 1.2l-5.1 11.34c-.14.32-.18.54-.18.74 0 .78.58 1.24 1.26 1.24.42 0 .94-.16 1.26-.96l1.02-2.46h6.5l1.02 2.44zm-4.24-10.28l2.34 5.68h-4.72l2.38-5.68z" })));
});
const MemoForwardRef = React.memo(SvgPriorAssessmentColored);
MemoForwardRef.displayName = "PriorAssessment";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PriorAssessmentColored.js.map