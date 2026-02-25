import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgClickeduBrand = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#3A3A3A", d: "M14.27 27.984a11.371 11.371 0 01-4.628-.72 11.62 11.62 0 01-3.98-2.534 12.008 12.008 0 01-2.692-3.94A12.293 12.293 0 012 16.08c-.01-1.621.299-3.228.909-4.723a12.02 12.02 0 012.64-3.976 11.631 11.631 0 013.947-2.588 11.375 11.375 0 014.618-.784l-.173 4.632a6.98 6.98 0 00-2.834.481 7.14 7.14 0 00-2.422 1.589 7.377 7.377 0 00-1.62 2.44 7.548 7.548 0 00.037 5.789 7.368 7.368 0 001.652 2.417 7.13 7.13 0 002.443 1.555 6.978 6.978 0 002.84.443l.233 4.629z" }),
        React.createElement("path", { fill: "#FC3D4A", d: "M16 14.667L23.467 4H30l-7.467 12L30 28h-6.533L16 14.667z" })));
});
const MemoForwardRef = React.memo(SvgClickeduBrand);
MemoForwardRef.displayName = "Clickedu";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ClickeduBrand.js.map