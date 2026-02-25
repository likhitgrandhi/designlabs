import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBookmarkOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M18.75 21.875a9.375 9.375 0 019.375-9.375h43.75a9.375 9.375 0 019.375 9.375v61.16c0 5.581-6.759 8.364-10.688 4.4L50 66.699 29.438 87.436c-3.93 3.963-10.688 1.18-10.688-4.401v-61.16zm9.375-3.125A3.125 3.125 0 0025 21.875v61.16l22.78-22.976a3.125 3.125 0 014.44 0L75 83.035v-61.16c0-1.726-1.4-3.125-3.125-3.125h-43.75z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgBookmarkOutlined);
MemoForwardRef.displayName = "Bookmark";
export default withSystemIcon(MemoForwardRef, "SvgBookmarkOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BookmarkOutlined.js.map