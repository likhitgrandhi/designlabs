import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgFrameInFrameOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M28.125 12.5c-8.63 0-15.625 6.996-15.625 15.625v43.75c0 8.63 6.996 15.625 15.625 15.625H75c6.904 0 12.5-5.596 12.5-12.5V28.125c0-8.63-6.996-15.625-15.625-15.625h-43.75zM81.25 50V28.125a9.375 9.375 0 00-9.375-9.375h-43.75a9.375 9.375 0 00-9.375 9.375v43.75a9.375 9.375 0 009.375 9.375H50V62.5C50 55.596 55.596 50 62.5 50h18.75z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgFrameInFrameOutlined);
MemoForwardRef.displayName = "FrameInFrame";
export default withSystemIcon(MemoForwardRef, "SvgFrameInFrameOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=FrameInFrameOutlined.js.map