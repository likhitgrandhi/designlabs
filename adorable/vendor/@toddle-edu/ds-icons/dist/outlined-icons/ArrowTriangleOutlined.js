import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgArrowTriangleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M7 5a1 1 0 00-2 0v4a1 1 0 001 1h4a1 1 0 100-2H7V5z" }),
        React.createElement("path", { d: "M29 16c0-3.325-1.27-6.654-3.808-9.192-5.076-5.077-13.308-5.077-18.384 0L5.322 8.293a1 1 0 001.414 1.414l1.486-1.485c4.295-4.296 11.26-4.296 15.556 0A10.963 10.963 0 0127 16c0 2.817-1.074 5.63-3.222 7.778-4.295 4.296-11.26 4.296-15.556 0A10.963 10.963 0 015 16a1 1 0 10-2 0c0 3.325 1.27 6.654 3.808 9.192 5.076 5.077 13.308 5.077 18.384 0A12.963 12.963 0 0029 16z" }),
        React.createElement("path", { d: "M15 19v-6l4 3-4 3z" }),
        React.createElement("path", { d: "M14.553 12.105a1 1 0 011.047.095l4 3a1 1 0 010 1.6l-4 3A1 1 0 0114 19v-6a1 1 0 01.553-.895zM16 17l1.334-1L16 14.999V17z" })));
});
const MemoForwardRef = React.memo(SvgArrowTriangleOutlined);
MemoForwardRef.displayName = "ArrowTriangle";
export default withSystemIcon(MemoForwardRef, "SvgArrowTriangleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ArrowTriangleOutlined.js.map