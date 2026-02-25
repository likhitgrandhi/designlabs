import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCommentCircleLeftOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 12.5c-20.71 0-37.5 16.79-37.5 37.5a37.35 37.35 0 003.399 15.624c.256.557.342 1.177.248 1.783l-3.038 19.544 20.2-2.807c.57-.08 1.153.001 1.681.232A37.363 37.363 0 0050 87.5c20.71 0 37.5-16.79 37.5-37.5S70.71 12.5 50 12.5zM6.25 50C6.25 25.837 25.837 6.25 50 6.25c24.162 0 43.75 19.587 43.75 43.75 0 24.162-19.588 43.75-43.75 43.75a43.629 43.629 0 01-16.688-3.296L13.97 93.142c-4.15.576-7.68-3.012-7.036-7.15l2.896-18.635A43.615 43.615 0 016.25 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCommentCircleLeftOutlined);
MemoForwardRef.displayName = "CommentCircleLeft";
export default withSystemIcon(MemoForwardRef, "SvgCommentCircleLeftOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CommentCircleLeftOutlined.js.map