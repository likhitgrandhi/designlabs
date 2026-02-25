import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgSlidesColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#fff", d: "M4 8a4 4 0 014-4h16a4 4 0 014 4v16a4 4 0 01-4 4H8a4 4 0 01-4-4V8z" }),
        React.createElement("path", { fill: "#FFAB00", fillRule: "evenodd", d: "M23 16a7 7 0 11-14 0 7 7 0 0114 0zm-9.778-4.157A4.999 4.999 0 0115 11.1V16a1 1 0 001 1h4.899a5.001 5.001 0 01-8.435 2.535 5 5 0 01.758-7.692zM17 11.1V15h3.899A5.003 5.003 0 0017 11.101z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#FFAB00", fillRule: "evenodd", d: "M8 3a5 5 0 00-5 5v16a5 5 0 005 5h16a5 5 0 005-5V8a5 5 0 00-5-5H8zM5 8a3 3 0 013-3h16a3 3 0 013 3v16a3 3 0 01-3 3H8a3 3 0 01-3-3V8z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSlidesColored);
MemoForwardRef.displayName = "Slides";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SlidesColored.js.map