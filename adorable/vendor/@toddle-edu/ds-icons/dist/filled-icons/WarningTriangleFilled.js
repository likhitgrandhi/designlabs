import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgWarningTriangleFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M16.714 90.625c-7.094 0-11.618-7.574-8.255-13.82l33.287-61.817c3.54-6.574 12.969-6.574 16.508 0L91.54 76.805c3.364 6.246-1.16 13.82-8.254 13.82H16.714zM46.875 37.5a3.125 3.125 0 116.25 0v18.75a3.125 3.125 0 11-6.25 0V37.5zm7.813 32.813a4.688 4.688 0 10-9.376 0 4.688 4.688 0 009.376 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgWarningTriangleFilled);
MemoForwardRef.displayName = "WarningTriangle";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=WarningTriangleFilled.js.map