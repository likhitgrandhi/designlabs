import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgPostOneColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#F76E88", d: "M16 25a1 1 0 100-2H8a1 1 0 100 2h8zM20 23a1 1 0 100 2h4a1 1 0 100-2h-4z" }),
        React.createElement("path", { fill: "#F76E88", fillRule: "evenodd", d: "M10 7a3 3 0 00-3 3v8a3 3 0 003 3h12a3 3 0 003-3v-8a3 3 0 00-3-3H10zm-1 3a1 1 0 011-1h12a1 1 0 011 1v8a1 1 0 01-1 1H10a1 1 0 01-1-1v-8z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#F76E88", fillRule: "evenodd", d: "M3 8a5 5 0 015-5h16a5 5 0 015 5v16a5 5 0 01-5 5H8a5 5 0 01-5-5V8zm5-3a3 3 0 00-3 3v16a3 3 0 003 3h16a3 3 0 003-3V8a3 3 0 00-3-3H8z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPostOneColored);
MemoForwardRef.displayName = "PostOne";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PostOneColored.js.map