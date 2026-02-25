import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgMarkAsReadOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M42.835 24.085a3.125 3.125 0 10-4.42-4.42L18.75 39.331l-7.165-7.166a3.125 3.125 0 10-4.42 4.42l9.375 9.375a3.125 3.125 0 004.42 0l21.875-21.875zM90.625 31.25h-37.5a3.125 3.125 0 100 6.25h37.5a3.125 3.125 0 100-6.25zM28.125 56.25c0-1.726 1.4-3.125 3.125-3.125h37.5a3.125 3.125 0 110 6.25h-37.5a3.125 3.125 0 01-3.125-3.125zM50 78.125C50 76.399 48.6 75 46.875 75h-37.5a3.125 3.125 0 100 6.25h37.5c1.726 0 3.125-1.4 3.125-3.125z" })));
});
const MemoForwardRef = React.memo(SvgMarkAsReadOutlined);
MemoForwardRef.displayName = "MarkAsRead";
export default withSystemIcon(MemoForwardRef, "SvgMarkAsReadOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=MarkAsReadOutlined.js.map