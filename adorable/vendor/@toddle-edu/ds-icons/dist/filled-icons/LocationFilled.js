import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgLocationFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M16 3c6.518 0 10.563 7.09 7.247 12.701l-5.525 9.35c-.774 1.31-2.67 1.31-3.444 0l-5.525-9.35C5.437 10.09 9.482 3 16 3zm0 5a3 3 0 100 6 3 3 0 000-6z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M23 27a1 1 0 110 2H9a1 1 0 110-2h14z" })));
});
const MemoForwardRef = React.memo(SvgLocationFilled);
MemoForwardRef.displayName = "Location";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=LocationFilled.js.map