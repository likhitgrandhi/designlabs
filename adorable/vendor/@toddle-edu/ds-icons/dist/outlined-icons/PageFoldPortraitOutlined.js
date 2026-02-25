import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPageFoldPortraitOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M25 12.5a6.25 6.25 0 00-6.25 6.25v62.5A6.25 6.25 0 0025 87.5h50a6.25 6.25 0 006.25-6.25V35.67L58.08 12.5H25zm-12.5 6.25c0-6.904 5.596-12.5 12.5-12.5h34.375c.829 0 1.624.33 2.21.915l25 25c.586.586.915 1.381.915 2.21V81.25c0 6.904-5.596 12.5-12.5 12.5H25c-6.904 0-12.5-5.596-12.5-12.5v-62.5z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M58.18 6.488a3.125 3.125 0 013.405.677l25 25a3.125 3.125 0 01-2.21 5.335h-12.5c-8.63 0-15.625-6.995-15.625-15.625v-12.5c0-1.264.761-2.403 1.93-2.887zm4.32 10.431v4.956a9.375 9.375 0 009.375 9.375h4.956L62.5 16.92zM34.375 53.125c0-1.726 1.4-3.125 3.125-3.125H50a3.125 3.125 0 110 6.25H37.5a3.125 3.125 0 01-3.125-3.125zM34.375 65.625c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPageFoldPortraitOutlined);
MemoForwardRef.displayName = "PageFoldPortrait";
export default withSystemIcon(MemoForwardRef, "SvgPageFoldPortraitOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PageFoldPortraitOutlined.js.map