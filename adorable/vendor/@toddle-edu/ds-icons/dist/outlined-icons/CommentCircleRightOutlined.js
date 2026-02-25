import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCommentCircleRightOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 18.75c17.259 0 31.25 13.991 31.25 31.25 0 4.653-1.015 9.06-2.832 13.02a3.126 3.126 0 00-.248 1.783L80.641 80.7 64.19 78.415c-.572-.08-1.154.001-1.682.232A31.134 31.134 0 0150 81.25c-17.259 0-31.25-13.991-31.25-31.25S32.741 18.75 50 18.75zM87.5 50c0-20.71-16.79-37.5-37.5-37.5S12.5 29.29 12.5 50 29.29 87.5 50 87.5c5.013 0 9.804-.986 14.183-2.776l16.64 2.312c3.63.505 6.719-2.635 6.156-6.256l-2.492-16.03A37.39 37.39 0 0087.5 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCommentCircleRightOutlined);
MemoForwardRef.displayName = "CommentCircleRight";
export default withSystemIcon(MemoForwardRef, "SvgCommentCircleRightOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CommentCircleRightOutlined.js.map