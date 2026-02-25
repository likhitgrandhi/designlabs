import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgFlagFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M18.75 65.674V15.625c0-1.726 1.4-3.125 3.125-3.125h61.206c5.568 0 8.356 6.732 4.419 10.67L70.044 40.624 87.5 58.081c3.937 3.937 1.149 10.669-4.42 10.669H25v15.626a3.125 3.125 0 11-6.25 0V65.674z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgFlagFilled);
MemoForwardRef.displayName = "Flag";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=FlagFilled.js.map