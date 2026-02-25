import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgArrowCircleLeftFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M30 16c0 7.732-6.268 14-14 14S2 23.732 2 16 8.268 2 16 2s14 6.268 14 14zm-15.293 4.707a1 1 0 01-1.414 0l-4-3.999-.007-.007A.997.997 0 019 16.006v-.012a.997.997 0 01.293-.701l4-4a1 1 0 011.414 1.414L12.414 15H22a1 1 0 110 2h-9.586l2.293 2.293a1 1 0 010 1.414z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgArrowCircleLeftFilled);
MemoForwardRef.displayName = "ArrowCircleLeft";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=ArrowCircleLeftFilled.js.map