import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgPipsColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#004AAD", fillRule: "evenodd", d: "M16 28c6.627 0 12-5.373 12-12S22.627 4 16 4 4 9.373 4 16s5.373 12 12 12zm0-3a9 9 0 100-18 9 9 0 000 18z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#EBEBEB", fillRule: "evenodd", d: "M1.002 29.876l5.433-11.438L9.15 12.72 16.467 7H30.267l-10.2 17h-9.949l-1.394 2.787-7.722 3.09zM12.618 19h3.828l3.75-6h-4.578l-3 6zM15 12h7l-5 8h-4l-1.5 3h8l9-15h-16L3 28l5-2 7-14z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#004AAD", d: "M12.5 8L3 28l5-2 7-14h7l-5 8h-4l-1.5 3h8l9-15h-16z" })));
});
const MemoForwardRef = React.memo(SvgPipsColored);
MemoForwardRef.displayName = "Pips";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PipsColored.js.map