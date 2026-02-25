import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTickFrameOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M70.96 49.085a3.125 3.125 0 10-4.42-4.42L46.875 64.331l-7.165-7.166a3.125 3.125 0 10-4.42 4.42l9.375 9.375a3.125 3.125 0 004.42 0L70.96 49.085z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 25c0-8.63 6.996-15.625 15.625-15.625h50c8.63 0 15.625 6.996 15.625 15.625v50c0 8.63-6.996 15.625-15.625 15.625H25c-8.63 0-15.625-6.996-15.625-15.625V25zm75 0v3.125h-68.75V25A9.375 9.375 0 0125 15.625h50A9.375 9.375 0 0184.375 25zm0 9.375h-68.75V75A9.375 9.375 0 0025 84.375h50A9.375 9.375 0 0084.375 75V34.375z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTickFrameOutlined);
MemoForwardRef.displayName = "TickFrame";
export default withSystemIcon(MemoForwardRef, "SvgTickFrameOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TickFrameOutlined.js.map