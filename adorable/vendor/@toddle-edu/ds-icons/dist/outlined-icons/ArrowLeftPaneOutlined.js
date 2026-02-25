import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgArrowLeftPaneOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M28.125 34.375A3.125 3.125 0 0025 37.5v6.25a3.125 3.125 0 106.25 0V37.5c0-1.726-1.4-3.125-3.125-3.125zM25 56.25a3.125 3.125 0 116.25 0v6.25a3.125 3.125 0 11-6.25 0v-6.25zM55.335 35.29a3.125 3.125 0 00-4.42 0l-12.5 12.5a3.125 3.125 0 000 4.42l12.5 12.5a3.125 3.125 0 104.42-4.42l-7.166-7.165h29.956a3.125 3.125 0 100-6.25H48.169l7.166-7.165a3.125 3.125 0 000-4.42z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M78.125 12.5c8.63 0 15.625 6.996 15.625 15.625v43.75c0 8.63-6.996 15.625-15.625 15.625h-56.25c-8.63 0-15.625-6.996-15.625-15.625v-43.75c0-8.63 6.996-15.625 15.625-15.625h56.25zM87.5 28.125a9.375 9.375 0 00-9.375-9.375H31.25V25A3.125 3.125 0 1125 25v-6.25h-3.125a9.375 9.375 0 00-9.375 9.375v43.75a9.375 9.375 0 009.375 9.375H25V75a3.125 3.125 0 116.25 0v6.25h46.875a9.375 9.375 0 009.375-9.375v-43.75z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgArrowLeftPaneOutlined);
MemoForwardRef.displayName = "ArrowLeftPane";
export default withSystemIcon(MemoForwardRef, "SvgArrowLeftPaneOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ArrowLeftPaneOutlined.js.map