import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDragOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M15.625 6.25a9.375 9.375 0 00-9.375 9.375v50A9.375 9.375 0 0015.625 75h10.986v9.375a9.375 9.375 0 009.375 9.375h6.05a3.125 3.125 0 100-6.25h-6.05a3.125 3.125 0 01-3.125-3.125V75h32.764A9.375 9.375 0 0075 65.625V32.818l9.384.034c1.726 0 3.125 1.4 3.125 3.125v6.05a3.125 3.125 0 006.25 0v-6.05a9.375 9.375 0 00-9.375-9.375L75 26.568V15.625a9.375 9.375 0 00-9.375-9.375h-50zM12.5 15.625c0-1.726 1.4-3.125 3.125-3.125h50c1.726 0 3.125 1.4 3.125 3.125v50c0 1.726-1.4 3.125-3.125 3.125h-50a3.125 3.125 0 01-3.125-3.125v-50z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M93.759 54.126a3.125 3.125 0 10-6.25 0v12.1a3.125 3.125 0 106.25 0v-12.1zM93.759 78.325a3.125 3.125 0 10-6.25 0v6.05c0 1.725-1.4 3.125-3.125 3.125h-6.05a3.125 3.125 0 100 6.25h6.05a9.375 9.375 0 009.375-9.375v-6.05zM54.135 87.5a3.125 3.125 0 100 6.25h12.1a3.125 3.125 0 100-6.25h-12.1z" })));
});
const MemoForwardRef = React.memo(SvgDragOutlined);
MemoForwardRef.displayName = "Drag";
export default withSystemIcon(MemoForwardRef, "SvgDragOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DragOutlined.js.map