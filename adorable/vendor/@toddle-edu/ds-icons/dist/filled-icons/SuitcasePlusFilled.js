import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgSuitcasePlusFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M20 4a3 3 0 013 3v1h3a3 3 0 013 3v14a3 3 0 01-3 3H6a3 3 0 01-3-3V11a3 3 0 013-3h3V7a3 3 0 013-3h8zm-4 9a1 1 0 00-1 1v3h-3a1 1 0 100 2h3v3a1 1 0 102 0v-3h3l.102-.005a1 1 0 000-1.99L20 17h-3v-3a1 1 0 00-1-1zm-4-7a1 1 0 00-1 1v1h10V7a1 1 0 00-1-1h-8z" })));
});
const MemoForwardRef = React.memo(SvgSuitcasePlusFilled);
MemoForwardRef.displayName = "SuitcasePlus";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=SuitcasePlusFilled.js.map