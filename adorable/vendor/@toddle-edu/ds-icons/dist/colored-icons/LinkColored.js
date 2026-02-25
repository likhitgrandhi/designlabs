import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgLinkColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#0AAEC2", d: "M18.707 6.707a4.657 4.657 0 016.586 6.586l-3.758 3.757a5 5 0 01-7.07 0l-.758-.757a1 1 0 00-1.414 1.414l.757.758a7 7 0 009.9 0l3.757-3.758a6.657 6.657 0 10-9.414-9.414l-3 3a1 1 0 001.414 1.414l3-3z" }),
        React.createElement("path", { fill: "#0AAEC2", d: "M10.464 14.95a5 5 0 017.071 0l.758.757a1 1 0 001.414-1.414l-.757-.757a7 7 0 00-9.9 0l-3.757 3.757a6.657 6.657 0 109.414 9.414l3-3a1 1 0 00-1.414-1.414l-3 3a4.657 4.657 0 01-6.586-6.586l3.757-3.757z" })));
});
const MemoForwardRef = React.memo(SvgLinkColored);
MemoForwardRef.displayName = "Link";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=LinkColored.js.map