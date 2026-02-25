import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCommentOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M28.125 34.375c0-1.726 1.4-3.125 3.125-3.125h37.5a3.125 3.125 0 110 6.25h-37.5a3.125 3.125 0 01-3.125-3.125zM31.25 50a3.125 3.125 0 100 6.25h37.5a3.125 3.125 0 100-6.25h-37.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 21.875c0-8.63 6.996-15.625 15.625-15.625h56.25c8.63 0 15.625 6.996 15.625 15.625v43.75c0 8.63-6.996 15.625-15.625 15.625H65.089c-.829 0-1.624.33-2.21.915l-10.67 10.67a3.125 3.125 0 01-4.419 0l-10.67-10.67a3.125 3.125 0 00-2.209-.915H21.875c-8.63 0-15.625-6.996-15.625-15.625v-43.75zM21.875 12.5a9.375 9.375 0 00-9.375 9.375v43.75A9.375 9.375 0 0021.875 75h13.036c2.487 0 4.871.988 6.63 2.746L50 86.206l8.46-8.46A9.375 9.375 0 0165.089 75h13.036a9.375 9.375 0 009.375-9.375v-43.75a9.375 9.375 0 00-9.375-9.375h-56.25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCommentOutlined);
MemoForwardRef.displayName = "Comment";
export default withSystemIcon(MemoForwardRef, "SvgCommentOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CommentOutlined.js.map