import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgArrowCircleRightFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M30 16c0 7.732-6.268 14-14 14S2 23.732 2 16 8.268 2 16 2s14 6.268 14 14zm-12.707-4.707a1 1 0 011.414 0l4 3.999.007.007a.997.997 0 01.286.695v.012a.997.997 0 01-.293.701l-4 4a1 1 0 01-1.414-1.414L19.586 17H10a1 1 0 110-2h9.586l-2.293-2.293a1 1 0 010-1.414z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgArrowCircleRightFilled);
MemoForwardRef.displayName = "ArrowCircleRight";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=ArrowCircleRightFilled.js.map