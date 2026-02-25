import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgWarningCircleColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#FB3", d: "M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2z" }),
        React.createElement("path", { fill: "#222", d: "M16 9a1 1 0 00-1 1v7a1 1 0 102 0v-7a1 1 0 00-1-1zM17.5 21.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" })));
});
const MemoForwardRef = React.memo(SvgWarningCircleColored);
MemoForwardRef.displayName = "WarningCircle";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=WarningCircleColored.js.map