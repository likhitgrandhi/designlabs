import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPageFoldLandscapeOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M87.5 75a6.25 6.25 0 01-6.25 6.25h-62.5A6.25 6.25 0 0112.5 75V25a6.25 6.25 0 016.25-6.25h45.58L87.5 41.92V75zm-6.25 12.5c6.904 0 12.5-5.596 12.5-12.5V40.625c0-.829-.33-1.624-.915-2.21l-25-25a3.125 3.125 0 00-2.21-.915H18.75c-6.904 0-12.5 5.596-12.5 12.5v50c0 6.904 5.596 12.5 12.5 12.5h62.5z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M25 53.125C25 51.399 26.4 50 28.125 50h18.75a3.125 3.125 0 110 6.25h-18.75A3.125 3.125 0 0125 53.125zM25 65.625c0-1.726 1.4-3.125 3.125-3.125h43.75a3.125 3.125 0 110 6.25h-43.75A3.125 3.125 0 0125 65.625zM93.512 41.82a3.125 3.125 0 00-.677-3.405l-25-25a3.125 3.125 0 00-5.335 2.21v12.5c0 8.63 6.996 15.625 15.625 15.625h12.5a3.125 3.125 0 002.887-1.93zM83.081 37.5h-4.956a9.375 9.375 0 01-9.375-9.375v-4.956L83.08 37.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPageFoldLandscapeOutlined);
MemoForwardRef.displayName = "PageFoldLandscape";
export default withSystemIcon(MemoForwardRef, "SvgPageFoldLandscapeOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PageFoldLandscapeOutlined.js.map