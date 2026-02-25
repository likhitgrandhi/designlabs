import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgFileExcelColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#0D9D59", d: "M4 6a4 4 0 014-4h12l8 8v16a4 4 0 01-4 4H8a4 4 0 01-4-4V6z" }),
        React.createElement("path", { stroke: "#fff", strokeLinecap: "round", strokeLinejoin: "round", strokeMiterlimit: 10, d: "M10 21h12M10 15v9M14 15v9M22 15v9M10 18h12M10 15h12M10 24h12" }),
        React.createElement("path", { fill: "#000", d: "M28 16v-6l-8-8v3.929a5 5 0 001.465 3.535L28 16z", opacity: 0.3 }),
        React.createElement("path", { fill: "#6BCE9F", d: "M20 2l8 8h-4a4 4 0 01-4-4V2z" })));
});
const MemoForwardRef = React.memo(SvgFileExcelColored);
MemoForwardRef.displayName = "FileExcel";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=FileExcelColored.js.map