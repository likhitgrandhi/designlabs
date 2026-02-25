import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgWarningCircleFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50C6.25 25.837 25.838 6.25 50 6.25S93.75 25.837 93.75 50c0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50zm40.625-18.75a3.125 3.125 0 116.25 0v21.875a3.125 3.125 0 11-6.25 0V31.25zM50 62.5a4.688 4.688 0 110 9.375 4.688 4.688 0 010-9.375z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgWarningCircleFilled);
MemoForwardRef.displayName = "WarningCircle";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=WarningCircleFilled.js.map