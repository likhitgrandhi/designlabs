import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgCameraColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#B646EE", d: "M3 12a4 4 0 014-4h.764a2 2 0 001.789-1.106l.894-1.788A2 2 0 0112.237 4h7.527a2 2 0 011.789 1.106l.894 1.788A2 2 0 0024.237 8H25a4 4 0 014 4v12a4 4 0 01-4 4H7a4 4 0 01-4-4V12z" }),
        React.createElement("path", { fill: "#B646EE", fillRule: "evenodd", d: "M12.236 5a1 1 0 00-.894.553l-.895 1.789A3 3 0 017.764 9H7a3 3 0 00-3 3v12a3 3 0 003 3h18a3 3 0 003-3V12a3 3 0 00-3-3h-.764a3 3 0 01-2.683-1.658l-.895-1.79A1 1 0 0019.764 5h-7.528zm-2.683-.342A3 3 0 0112.236 3h7.528a3 3 0 012.683 1.658l.895 1.79a1 1 0 00.894.552H25a5 5 0 015 5v12a5 5 0 01-5 5H7a5 5 0 01-5-5V12a5 5 0 015-5h.764a1 1 0 00.894-.553l.895-1.789z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#FAFAFA", fillRule: "evenodd", d: "M23 13a1 1 0 011-1h1a1 1 0 110 2h-1a1 1 0 01-1-1z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#FAFAFA", d: "M21 17a5 5 0 11-10 0 5 5 0 0110 0z" })));
});
const MemoForwardRef = React.memo(SvgCameraColored);
MemoForwardRef.displayName = "Camera";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=CameraColored.js.map