import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChatLeftDotsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M71.875 42.188a4.687 4.687 0 11-9.375 0 4.687 4.687 0 019.375 0zM32.813 46.875a4.687 4.687 0 100-9.375 4.687 4.687 0 000 9.375zM54.688 42.188a4.687 4.687 0 11-9.375 0 4.687 4.687 0 019.374 0z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M25 9.375C16.37 9.375 9.375 16.37 9.375 25v62.5a3.125 3.125 0 005.335 2.21l13.794-13.795a3.125 3.125 0 012.21-.915H75c8.63 0 15.625-6.996 15.625-15.625V25c0-8.63-6.996-15.625-15.625-15.625H25zM15.625 25A9.375 9.375 0 0125 15.625h50A9.375 9.375 0 0184.375 25v34.375A9.375 9.375 0 0175 68.75H30.714c-2.487 0-4.871.988-6.63 2.746l-8.459 8.46V25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgChatLeftDotsOutlined);
MemoForwardRef.displayName = "ChatLeftDots";
export default withSystemIcon(MemoForwardRef, "SvgChatLeftDotsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChatLeftDotsOutlined.js.map