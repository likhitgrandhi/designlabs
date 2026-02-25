import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUploadOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M22.79 32.165a3.125 3.125 0 104.42 4.42l19.665-19.666v54.956a3.125 3.125 0 106.25 0V16.919L72.79 36.585a3.125 3.125 0 104.42-4.42l-25-25a3.125 3.125 0 00-4.42 0l-25 25zM9.375 90.625c0-1.726 1.4-3.125 3.125-3.125h75a3.125 3.125 0 110 6.25h-75a3.125 3.125 0 01-3.125-3.125z" })));
});
const MemoForwardRef = React.memo(SvgUploadOutlined);
MemoForwardRef.displayName = "Upload";
export default withSystemIcon(MemoForwardRef, "SvgUploadOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UploadOutlined.js.map