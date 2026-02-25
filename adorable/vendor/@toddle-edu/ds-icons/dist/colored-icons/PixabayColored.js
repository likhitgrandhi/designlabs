import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgPixabayColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("rect", { width: 26, height: 26, x: 3, y: 3, fill: "#48A947", rx: 2 }),
        React.createElement("path", { stroke: "#fff", strokeWidth: 2, d: "M7.5 25v-5.5m0 0v-4.722A3.778 3.778 0 0111.278 11h.472A4.25 4.25 0 0116 15.25v0a4.25 4.25 0 01-4.25 4.25H7.5z" }),
        React.createElement("path", { fill: "#fff", d: "M18.5 10H16l3.5 5-4 5.5H18l3-4 3 4h2.5l-4-5.5 3.5-5h-2.5L21 13.5 18.5 10z" })));
});
const MemoForwardRef = React.memo(SvgPixabayColored);
MemoForwardRef.displayName = "Pixabay";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PixabayColored.js.map