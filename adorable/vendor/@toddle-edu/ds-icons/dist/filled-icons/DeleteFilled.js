import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgDeleteFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M12 2a3 3 0 00-3 3v1H3a1 1 0 000 2h1.087l1.586 17.453A5 5 0 0010.653 30h10.694a5 5 0 004.98-4.547L27.913 8H29a1 1 0 100-2h-6V5a3 3 0 00-3-3h-8zm9 4V5a1 1 0 00-1-1h-8a1 1 0 00-1 1v1h10zm-8 5a1 1 0 011 1v10a1 1 0 11-2 0V12a1 1 0 011-1zm7 1a1 1 0 10-2 0v10a1 1 0 102 0V12z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgDeleteFilled);
MemoForwardRef.displayName = "Delete";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=DeleteFilled.js.map