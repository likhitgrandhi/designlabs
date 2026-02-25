import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgCourtOrderColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { stroke: "#D67900", strokeLinecap: "round", strokeWidth: 2, d: "M5.5 26.5l10-10" }),
        React.createElement("path", { stroke: "#D67900", strokeLinecap: "round", strokeWidth: 4, d: "M4.5 27.5l6-6" }),
        React.createElement("path", { stroke: "#D67900", strokeLinecap: "round", strokeWidth: 2, d: "M18 28h10" }),
        React.createElement("path", { fill: "#D67900", stroke: "#D67900", strokeWidth: 2, d: "M13.672 4.828l-1.844 1.844a4 4 0 000 5.656l7.844 7.844a4 4 0 005.656 0l1.844-1.844a4 4 0 000-5.656l-7.844-7.844a4 4 0 00-5.656 0z" })));
});
const MemoForwardRef = React.memo(SvgCourtOrderColored);
MemoForwardRef.displayName = "CourtOrder";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=CourtOrderColored.js.map