import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgPageSquareColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#fff", d: "M5 7a2 2 0 012-2h18a2 2 0 012 2v18a2 2 0 01-2 2H7a2 2 0 01-2-2V7z" }),
        React.createElement("path", { fill: "#4284F2", d: "M9 11a1 1 0 011-1h12a1 1 0 110 2H10a1 1 0 01-1-1zM9 16a1 1 0 011-1h12a1 1 0 110 2H10a1 1 0 01-1-1zM10 20a1 1 0 100 2h8a1 1 0 100-2h-8z" }),
        React.createElement("path", { fill: "#4284F2", fillRule: "evenodd", d: "M8 3a5 5 0 00-5 5v16a5 5 0 005 5h16a5 5 0 005-5V8a5 5 0 00-5-5H8zM5 8a3 3 0 013-3h16a3 3 0 013 3v16a3 3 0 01-3 3H8a3 3 0 01-3-3V8z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPageSquareColored);
MemoForwardRef.displayName = "PageSquare";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PageSquareColored.js.map