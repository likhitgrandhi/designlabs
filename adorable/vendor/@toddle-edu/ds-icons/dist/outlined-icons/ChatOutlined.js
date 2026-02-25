import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChatOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 25c0-8.63 6.996-15.625 15.625-15.625h50c8.63 0 15.625 6.996 15.625 15.625v37.5c0 8.63-6.996 15.625-15.625 15.625H63.774c-.902 0-1.759.389-2.352 1.067l-9.07 10.366a3.125 3.125 0 01-4.704 0l-9.07-10.366a3.125 3.125 0 00-2.352-1.067H25c-8.63 0-15.625-6.996-15.625-15.625V25zM25 15.625A9.375 9.375 0 0015.625 25v37.5A9.375 9.375 0 0025 71.875h11.226a9.375 9.375 0 017.056 3.201L50 82.754l6.718-7.678a9.375 9.375 0 017.056-3.201H75a9.375 9.375 0 009.375-9.375V25A9.375 9.375 0 0075 15.625H25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgChatOutlined);
MemoForwardRef.displayName = "Chat";
export default withSystemIcon(MemoForwardRef, "SvgChatOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChatOutlined.js.map