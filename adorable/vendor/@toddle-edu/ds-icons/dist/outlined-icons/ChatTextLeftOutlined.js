import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChatTextLeftOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 25c0-8.63 6.996-15.625 15.625-15.625h50c8.63 0 15.625 6.996 15.625 15.625v34.375C90.625 68.005 83.629 75 75 75H30.714c-.829 0-1.624.33-2.21.915L14.71 89.71a3.125 3.125 0 01-5.335-2.21V25zM25 15.625A9.375 9.375 0 0015.625 25v54.956l8.46-8.46a9.375 9.375 0 016.629-2.746H75a9.375 9.375 0 009.375-9.375V25A9.375 9.375 0 0075 15.625H25z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M31.25 34.375c0-1.726 1.4-3.125 3.125-3.125h31.25a3.125 3.125 0 110 6.25h-31.25a3.125 3.125 0 01-3.125-3.125zM31.25 50c0-1.726 1.4-3.125 3.125-3.125h31.25a3.125 3.125 0 110 6.25h-31.25A3.125 3.125 0 0131.25 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgChatTextLeftOutlined);
MemoForwardRef.displayName = "ChatTextLeft";
export default withSystemIcon(MemoForwardRef, "SvgChatTextLeftOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChatTextLeftOutlined.js.map