import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTextOutdentOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M43.75 18.75c0-1.726 1.4-3.125 3.125-3.125h37.5a3.125 3.125 0 110 6.25h-37.5a3.125 3.125 0 01-3.125-3.125zM43.75 50c0-1.726 1.4-3.125 3.125-3.125h37.5a3.125 3.125 0 110 6.25h-37.5A3.125 3.125 0 0143.75 50zM12.5 81.25c0-1.726 1.4-3.125 3.125-3.125h68.75a3.125 3.125 0 110 6.25h-68.75A3.125 3.125 0 0112.5 81.25zM33.46 16.54a3.125 3.125 0 00-4.42 0L13.415 32.165a3.125 3.125 0 000 4.42L29.04 52.21a3.125 3.125 0 104.42-4.42L20.044 34.375 33.46 20.96a3.125 3.125 0 000-4.42z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTextOutdentOutlined);
MemoForwardRef.displayName = "TextOutdent";
export default withSystemIcon(MemoForwardRef, "SvgTextOutdentOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TextOutdentOutlined.js.map