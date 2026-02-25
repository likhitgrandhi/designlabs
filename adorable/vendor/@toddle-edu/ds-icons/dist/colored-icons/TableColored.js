import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgTableColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("rect", { width: 24, height: 24, x: 4, y: 4, fill: "#fff", rx: 4 }),
        React.createElement("path", { fill: "#0AAEC2", fillRule: "evenodd", d: "M8 3a5 5 0 00-5 5v16a5 5 0 005 5h16a5 5 0 005-5V8a5 5 0 00-5-5H8zm19 16v-6H17v6h10zm-10 2h10v3a3 3 0 01-3 3h-7v-6zm-2-2v-6H5v6h10zM5 21h10v6H8a3 3 0 01-3-3v-3zm0-10h10V5H8a3 3 0 00-3 3v3zm12 0h10V8a3 3 0 00-3-3h-7v6z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTableColored);
MemoForwardRef.displayName = "Table";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=TableColored.js.map