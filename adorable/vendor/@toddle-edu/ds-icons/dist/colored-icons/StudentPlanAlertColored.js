import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgStudentPlanAlertColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#009CAD", d: "M7 17H3a1 1 0 110-2h4a1 1 0 110 2zM7 23H3a1 1 0 110-2h4a1 1 0 110 2zM7 11H3a1 1 0 110-2h4a1 1 0 110 2z" }),
        React.createElement("path", { fill: "#009CAD", d: "M28 24V8a4 4 0 00-4-4H9a4 4 0 00-4 4v16a4 4 0 004 4h15a4 4 0 004-4z" }),
        React.createElement("path", { fill: "#009CAD", d: "M27 8a3 3 0 00-3-3H9a3 3 0 00-3 3v16a3 3 0 003 3h15a3 3 0 003-3V8zm2 16a5 5 0 01-5 5H9a5 5 0 01-5-5V8a5 5 0 015-5h15a5 5 0 015 5v16z" }),
        React.createElement("path", { fill: "#fff", d: "M17 15a2 2 0 100-4 2 2 0 000 4zM17 17.5c-1.703 0-3.207.681-4.11 1.721-.905 1.043.23 2.279 1.61 2.279h5c1.38 0 2.515-1.236 1.61-2.279-.903-1.04-2.407-1.721-4.11-1.721z" }),
        React.createElement("path", { stroke: "#fff", strokeMiterlimit: 10, strokeWidth: 2, d: "M17 15a2 2 0 100-4 2 2 0 000 4zM17 17.5c-1.703 0-3.207.681-4.11 1.721-.905 1.043.23 2.279 1.61 2.279h5c1.38 0 2.515-1.236 1.61-2.279-.903-1.04-2.407-1.721-4.11-1.721z" })));
});
const MemoForwardRef = React.memo(SvgStudentPlanAlertColored);
MemoForwardRef.displayName = "StudentPlanAlert";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=StudentPlanAlertColored.js.map