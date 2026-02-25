import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgImageColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#fff", d: "M28 8a4 4 0 00-4-4H8a4 4 0 00-4 4v16a4 4 0 004 4h16a4 4 0 004-4V8z" }),
        React.createElement("path", { fill: "#fff", d: "M20.5 14a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" }),
        React.createElement("path", { stroke: "#B563E0", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 20l4.172-4.172a4 4 0 015.656 0L25 27m-1 1H8a4 4 0 01-4-4V8a4 4 0 014-4h16a4 4 0 014 4v16a4 4 0 01-4 4zm-6-16.5a2.5 2.5 0 105 0 2.5 2.5 0 00-5 0z" })));
});
const MemoForwardRef = React.memo(SvgImageColored);
MemoForwardRef.displayName = "Image";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ImageColored.js.map