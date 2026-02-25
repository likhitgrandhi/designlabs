import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgSpecialNeedsColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#6262F5", d: "M29 16c0 7.18-5.82 13-13 13S3 23.18 3 16 8.82 3 16 3s13 5.82 13 13z" }),
        React.createElement("path", { fill: "#fff", d: "M15.967 13H21a1 1 0 010 2h-4.085v2.672l4.621 4.621a1 1 0 01-1.414 1.414l-4.293-4.293-4.293 4.293a1 1 0 01-1.414-1.414l4.793-4.793V15H11a1 1 0 010-2h4.864l.051-.003c.018 0 .035.002.052.003zM16 8a2 2 0 110 4 2 2 0 010-4z" })));
});
const MemoForwardRef = React.memo(SvgSpecialNeedsColored);
MemoForwardRef.displayName = "SpecialNeeds";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SpecialNeedsColored.js.map