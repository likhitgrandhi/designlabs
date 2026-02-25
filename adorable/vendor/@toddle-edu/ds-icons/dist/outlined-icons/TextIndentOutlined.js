import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTextIndentOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M13.415 16.54a3.125 3.125 0 014.42 0L33.46 32.165a3.125 3.125 0 010 4.42L17.835 52.21a3.125 3.125 0 11-4.42-4.42l13.416-13.415L13.415 20.96a3.125 3.125 0 010-4.42zM43.75 18.75c0-1.726 1.4-3.125 3.125-3.125h37.5a3.125 3.125 0 110 6.25h-37.5a3.125 3.125 0 01-3.125-3.125zM43.75 50c0-1.726 1.4-3.125 3.125-3.125h37.5a3.125 3.125 0 110 6.25h-37.5A3.125 3.125 0 0143.75 50zM12.5 81.25c0-1.726 1.4-3.125 3.125-3.125h68.75a3.125 3.125 0 110 6.25h-68.75A3.125 3.125 0 0112.5 81.25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTextIndentOutlined);
MemoForwardRef.displayName = "TextIndent";
export default withSystemIcon(MemoForwardRef, "SvgTextIndentOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TextIndentOutlined.js.map