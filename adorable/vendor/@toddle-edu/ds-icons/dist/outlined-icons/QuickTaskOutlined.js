import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgQuickTaskOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M34.375 65.625a3.125 3.125 0 100 6.25h31.25a3.125 3.125 0 100-6.25h-31.25zM31.25 50c0-1.726 1.4-3.125 3.125-3.125h31.25a3.125 3.125 0 110 6.25h-31.25A3.125 3.125 0 0131.25 50z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M37.5 18.75c0-6.904 5.596-12.5 12.5-12.5s12.5 5.596 12.5 12.5h9.375c8.63 0 15.625 6.996 15.625 15.625v43.75c0 8.63-6.996 15.625-15.625 15.625h-43.75c-8.63 0-15.625-6.996-15.625-15.625v-43.75c0-8.63 6.996-15.625 15.625-15.625H37.5zm6.25 0a6.25 6.25 0 1112.5 0 6.25 6.25 0 01-12.5 0zm3.125 12.106v3.519a3.125 3.125 0 106.25 0v-3.519A12.525 12.525 0 0060.828 25h11.047a9.375 9.375 0 019.375 9.375v43.75a9.375 9.375 0 01-9.375 9.375h-43.75a9.375 9.375 0 01-9.375-9.375v-43.75A9.375 9.375 0 0128.125 25h11.047a12.525 12.525 0 007.703 5.856z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgQuickTaskOutlined);
MemoForwardRef.displayName = "QuickTask";
export default withSystemIcon(MemoForwardRef, "SvgQuickTaskOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=QuickTaskOutlined.js.map