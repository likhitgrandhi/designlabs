import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgWarningTriangleColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#FB3", fillRule: "evenodd", d: "M2.707 23.578C1.631 25.576 3.078 28 5.348 28h21.304c2.27 0 3.717-2.424 2.641-4.422L18.641 3.796c-1.132-2.103-4.15-2.103-5.282 0L2.707 23.578z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#222", d: "M16 10a1 1 0 00-1 1v6a1 1 0 102 0v-6a1 1 0 00-1-1zM16 20a1.5 1.5 0 110 3 1.5 1.5 0 010-3z" })));
});
const MemoForwardRef = React.memo(SvgWarningTriangleColored);
MemoForwardRef.displayName = "WarningTriangle";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=WarningTriangleColored.js.map