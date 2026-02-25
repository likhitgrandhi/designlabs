import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChatDotsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M71.875 42.188a4.687 4.687 0 11-9.375 0 4.687 4.687 0 019.375 0zM32.813 46.875a4.687 4.687 0 100-9.375 4.687 4.687 0 000 9.375zM54.688 42.188a4.687 4.687 0 11-9.375 0 4.687 4.687 0 019.374 0z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M25 9.375C16.37 9.375 9.375 16.371 9.375 25v37.5c0 8.63 6.996 15.625 15.625 15.625h11.226c.902 0 1.759.389 2.352 1.067l9.07 10.366a3.125 3.125 0 004.704 0l9.07-10.366a3.125 3.125 0 012.352-1.067H75c8.63 0 15.625-6.996 15.625-15.625V25c0-8.63-6.996-15.625-15.625-15.625H25zM15.625 25A9.375 9.375 0 0125 15.625h50A9.375 9.375 0 0184.375 25v37.5A9.375 9.375 0 0175 71.875H63.774a9.375 9.375 0 00-7.056 3.201L50 82.754l-6.718-7.678a9.375 9.375 0 00-7.056-3.201H25a9.375 9.375 0 01-9.375-9.375V25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgChatDotsOutlined);
MemoForwardRef.displayName = "ChatDots";
export default withSystemIcon(MemoForwardRef, "SvgChatDotsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChatDotsOutlined.js.map