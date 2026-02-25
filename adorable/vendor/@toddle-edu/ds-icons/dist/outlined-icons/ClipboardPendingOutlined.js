import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgClipboardPendingOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M28.659 18.75h-.534a9.375 9.375 0 00-9.375 9.375v50a9.375 9.375 0 009.375 9.375h25a3.125 3.125 0 110 6.25h-25c-8.63 0-15.625-6.996-15.625-15.625v-50c0-8.63 6.996-15.625 15.625-15.625h.534A9.379 9.379 0 0137.5 6.25h25a9.379 9.379 0 018.841 6.25h.534c8.63 0 15.625 6.996 15.625 15.625V50a3.125 3.125 0 11-6.25 0V28.125a9.375 9.375 0 00-9.375-9.375h-.534A9.379 9.379 0 0162.5 25h-25a9.379 9.379 0 01-8.841-6.25zm5.716-3.125c0 1.726 1.4 3.125 3.125 3.125h25a3.125 3.125 0 100-6.25h-25a3.125 3.125 0 00-3.125 3.125z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M78.125 70.313a3.125 3.125 0 10-6.25 0v6.16c0 .814.317 1.595.884 2.179l3.125 3.214a3.125 3.125 0 004.482-4.357l-2.241-2.305v-4.891z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M56.25 75c0-10.355 8.395-18.75 18.75-18.75S93.75 64.645 93.75 75 85.355 93.75 75 93.75 56.25 85.355 56.25 75zM75 62.5c-6.904 0-12.5 5.596-12.5 12.5S68.096 87.5 75 87.5 87.5 81.904 87.5 75 81.904 62.5 75 62.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgClipboardPendingOutlined);
MemoForwardRef.displayName = "ClipboardPending";
export default withSystemIcon(MemoForwardRef, "SvgClipboardPendingOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ClipboardPendingOutlined.js.map