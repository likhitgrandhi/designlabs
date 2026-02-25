import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgSheetsColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("rect", { width: 24, height: 24, x: 4, y: 4, fill: "#fff", rx: 4 }),
        React.createElement("path", { fill: "#0D9D59", fillRule: "evenodd", d: "M3 8a5 5 0 015-5h16a5 5 0 015 5v16a5 5 0 01-5 5H8a5 5 0 01-5-5V8zm2 7v9a3 3 0 003 3h3V15H5zm6-2H5V8a3 3 0 013-3h3v8zm2 2v12h11a3 3 0 003-3v-9H13zm14-2H13V5h11a3 3 0 013 3v5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSheetsColored);
MemoForwardRef.displayName = "Sheets";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SheetsColored.js.map