import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgAboriginalFlagColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#000", stroke: "#000", strokeWidth: 2, d: "M3 15V5.5a.5.5 0 01.5-.5h25a.5.5 0 01.5.5V15H3z" }),
        React.createElement("path", { fill: "#C00", stroke: "#C00", strokeWidth: 2, d: "M3 26.5V17h26v9.5a.5.5 0 01-.5.5h-25a.5.5 0 01-.5-.5z" }),
        React.createElement("circle", { cx: 16, cy: 16, r: 5, fill: "#FF0" })));
});
const MemoForwardRef = React.memo(SvgAboriginalFlagColored);
MemoForwardRef.displayName = "AboriginalFlag";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=AboriginalFlagColored.js.map