import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgGeneralAssessmentColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#fff", d: "M10 5a2 2 0 012-2h8a2 2 0 110 4h-8a2 2 0 01-2-2z" }),
        React.createElement("path", { fill: "#855900", d: "M10 14a1 1 0 011-1h10a1 1 0 110 2H11a1 1 0 01-1-1zM10 20a1 1 0 011-1h10a1 1 0 110 2H11a1 1 0 01-1-1z" }),
        React.createElement("path", { fill: "#855900", fillRule: "evenodd", d: "M24 4h-1.17A3.001 3.001 0 0020 2h-8a3.001 3.001 0 00-2.83 2H8a4 4 0 00-4 4v18a4 4 0 004 4h16a4 4 0 004-4V8a4 4 0 00-4-4zM8 6h1.17A3.001 3.001 0 0012 8h8a3.001 3.001 0 002.83-2H24a2 2 0 012 2v18a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2zm4-2a1 1 0 100 2h8a1 1 0 100-2h-8z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgGeneralAssessmentColored);
MemoForwardRef.displayName = "GeneralAssessment";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=GeneralAssessmentColored.js.map