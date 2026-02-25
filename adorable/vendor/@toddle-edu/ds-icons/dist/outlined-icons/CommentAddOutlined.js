import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCommentAddOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 31.25a3.125 3.125 0 00-3.125 3.125v12.5h-12.5a3.125 3.125 0 100 6.25h12.5v12.5a3.125 3.125 0 106.25 0v-12.5h12.5a3.125 3.125 0 100-6.25h-12.5v-12.5c0-1.726-1.4-3.125-3.125-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M93.75 50C93.75 25.837 74.162 6.25 50 6.25 25.837 6.25 6.25 25.837 6.25 50c0 24.162 19.587 43.75 43.75 43.75a43.629 43.629 0 0016.688-3.296l19.343 2.688c4.15.576 7.68-3.012 7.036-7.15l-2.896-18.635A43.615 43.615 0 0093.75 50zM50 12.5c20.71 0 37.5 16.79 37.5 37.5a37.35 37.35 0 01-3.399 15.624 3.125 3.125 0 00-.248 1.783l3.038 19.544-20.2-2.807c-.57-.08-1.153.001-1.681.232A37.363 37.363 0 0150 87.5c-20.71 0-37.5-16.79-37.5-37.5S29.29 12.5 50 12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCommentAddOutlined);
MemoForwardRef.displayName = "CommentAdd";
export default withSystemIcon(MemoForwardRef, "SvgCommentAddOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CommentAddOutlined.js.map