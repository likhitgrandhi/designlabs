import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgMinusCircleFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M16 2c7.732 0 14 6.268 14 14s-6.268 14-14 14S2 23.732 2 16 8.268 2 16 2zm-6 13a1 1 0 100 2h12l.102-.005a1 1 0 000-1.99L22 15H10z" })));
});
const MemoForwardRef = React.memo(SvgMinusCircleFilled);
MemoForwardRef.displayName = "MinusCircle";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=MinusCircleFilled.js.map