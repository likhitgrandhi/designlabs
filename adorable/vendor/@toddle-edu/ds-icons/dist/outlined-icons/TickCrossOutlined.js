import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTickCrossOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M53.131 9.375a3.125 3.125 0 00-6.25 0l-.01 81.25a3.125 3.125 0 006.25 0l.01-81.25zM36.66 42.757a3.125 3.125 0 00-4.57-4.264L16.875 54.795l-5.215-5.588a3.125 3.125 0 00-4.57 4.264l7.5 8.036a3.125 3.125 0 004.57 0l17.5-18.75zm56.175-5.904a3.125 3.125 0 010 4.42L84.107 50l8.728 8.728a3.125 3.125 0 01-4.42 4.42l-8.728-8.729-8.727 8.728a3.125 3.125 0 11-4.42-4.42L75.268 50l-8.728-8.728a3.125 3.125 0 114.42-4.42l8.728 8.729 8.727-8.728a3.125 3.125 0 014.42 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTickCrossOutlined);
MemoForwardRef.displayName = "TickCross";
export default withSystemIcon(MemoForwardRef, "SvgTickCrossOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TickCrossOutlined.js.map