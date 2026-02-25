import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgZipFileColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("rect", { width: 24, height: 24, x: 3.923, y: 3.923, fill: "#fff", rx: 3.692 }),
        React.createElement("path", { fill: "#FFAB00", d: "M13.923 22.923a1 1 0 00-1-1h-1v-2h1a1 1 0 100-2h-1v-2h1a1 1 0 100-2h-1v-2h1a1 1 0 100-2h-1v-1a1 1 0 00-1-1h-2a1 1 0 000 2h1v2h-1a1 1 0 100 2h1v2h-1a1 1 0 100 2h1v2h-1a1 1 0 100 2h1v1a1 1 0 001 1h2a1 1 0 001-1z" }),
        React.createElement("path", { fill: "#FFAB00", fillRule: "evenodd", d: "M7.952 3A4.952 4.952 0 003 7.952v16.096A4.952 4.952 0 007.952 29h16.096A4.952 4.952 0 0029 24.048V7.952A4.952 4.952 0 0024.048 3H7.952zM4.857 7.952a3.095 3.095 0 013.095-3.095h16.096a3.095 3.095 0 013.095 3.095v16.096a3.095 3.095 0 01-3.095 3.095H7.952a3.095 3.095 0 01-3.095-3.095V7.952z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgZipFileColored);
MemoForwardRef.displayName = "ZipFile";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ZipFileColored.js.map