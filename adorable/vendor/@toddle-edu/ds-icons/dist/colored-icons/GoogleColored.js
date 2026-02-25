import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgGoogleColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#F75961", fillRule: "evenodd", d: "M16 8.64c2.253 0 3.773.973 4.64 1.787l3.386-3.307C21.947 5.187 19.24 4 16 4c-4.694 0-8.747 2.693-10.72 6.613l3.88 3.014c.973-2.894 3.666-4.987 6.84-4.987z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#4285F4", fillRule: "evenodd", d: "M27.52 16.267c0-.987-.08-1.707-.253-2.454H16v4.454h6.613c-.133 1.106-.853 2.773-2.453 3.893l3.787 2.933C26.213 23 27.52 19.92 27.52 16.267z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#FFAB00", fillRule: "evenodd", d: "M9.173 18.373a7.387 7.387 0 01-.4-2.373c0-.827.147-1.627.387-2.373l-3.88-3.014A12.01 12.01 0 004 16c0 1.933.467 3.76 1.28 5.387l3.893-3.014z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#34A853", fillRule: "evenodd", d: "M16 28c3.24 0 5.96-1.067 7.947-2.907L20.16 22.16c-1.014.707-2.373 1.2-4.16 1.2-3.174 0-5.867-2.093-6.827-4.987l-3.88 3.014C7.267 25.307 11.306 28 16 28z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgGoogleColored);
MemoForwardRef.displayName = "Google";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=GoogleColored.js.map