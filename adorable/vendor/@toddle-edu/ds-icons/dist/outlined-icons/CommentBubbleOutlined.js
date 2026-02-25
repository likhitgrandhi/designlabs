import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCommentBubbleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M78.125 50a3.125 3.125 0 10-6.25 0c0 12.081-9.794 21.875-21.875 21.875a3.125 3.125 0 100 6.25c15.533 0 28.125-12.592 28.125-28.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M50 6.25C25.837 6.25 6.25 25.837 6.25 50a43.615 43.615 0 003.58 17.357L6.932 85.991c-.644 4.14 2.887 7.727 7.036 7.15l19.343-2.687A43.629 43.629 0 0050 93.75c24.162 0 43.75-19.588 43.75-43.75C93.75 25.837 74.162 6.25 50 6.25zM12.5 50c0-20.71 16.79-37.5 37.5-37.5S87.5 29.29 87.5 50 70.71 87.5 50 87.5a37.363 37.363 0 01-15.01-3.124 3.125 3.125 0 00-1.682-.232l-20.2 2.807 3.038-19.544a3.125 3.125 0 00-.247-1.783A37.35 37.35 0 0112.5 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCommentBubbleOutlined);
MemoForwardRef.displayName = "CommentBubble";
export default withSystemIcon(MemoForwardRef, "SvgCommentBubbleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CommentBubbleOutlined.js.map