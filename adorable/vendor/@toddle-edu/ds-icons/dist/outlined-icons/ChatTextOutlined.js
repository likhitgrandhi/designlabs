import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChatTextOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", { fillRule: "evenodd", clipRule: "evenodd" },
            React.createElement("path", { d: "M3 8a5 5 0 015-5h16a5 5 0 015 5v12a5 5 0 01-5 5h-3.593a1 1 0 00-.752.341l-2.902 3.317a1 1 0 01-1.506 0l-2.902-3.317a1 1 0 00-.753-.341H8a5 5 0 01-5-5V8zm5-3a3 3 0 00-3 3v12a3 3 0 003 3h3.592a3 3 0 012.258 1.024L16 26.482l2.15-2.457A3 3 0 0120.408 23H24a3 3 0 003-3V8a3 3 0 00-3-3H8z" }),
            React.createElement("path", { d: "M10 12a1 1 0 011-1h10a1 1 0 110 2H11a1 1 0 01-1-1zM10 17a1 1 0 011-1h10a1 1 0 110 2H11a1 1 0 01-1-1z" }))));
});
const MemoForwardRef = React.memo(SvgChatTextOutlined);
MemoForwardRef.displayName = "ChatText";
export default withSystemIcon(MemoForwardRef, "SvgChatTextOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChatTextOutlined.js.map