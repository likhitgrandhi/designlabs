import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCommentDotsRightOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 15.625c18.985 0 34.375 15.39 34.375 34.375 0 5.117-1.116 9.965-3.115 14.322-.5 1.087-.616 2.247-.613 3.22.002 1.005.135 2.059.315 3.075.303 1.711.803 3.626 1.266 5.4l.234.897c.547 2.118.985 3.954 1.13 5.411.062.63.056 1.072.021 1.361-.233.04-.687.084-1.481.021-1.491-.117-3.364-.531-5.527-1.058l-1.01-.248c-1.787-.44-3.71-.914-5.436-1.2-1.044-.173-2.122-.297-3.15-.293-1.002.004-2.161.128-3.25.604A34.248 34.248 0 0150 84.375c-18.985 0-34.375-15.39-34.375-34.375S31.015 15.625 50 15.625zM90.625 50C90.625 27.563 72.437 9.375 50 9.375S9.375 27.563 9.375 50 27.563 90.625 50 90.625c5.776 0 11.28-1.207 16.263-3.387.012-.004.223-.078.77-.08.543-.002 1.24.066 2.105.209 1.464.242 3.1.645 4.892 1.086l1.096.269c2.114.515 4.452 1.054 6.516 1.216 1.835.144 4.611.11 6.509-1.795.992-.995 1.422-2.223 1.604-3.276.181-1.05.156-2.146.056-3.158-.2-2.01-.765-4.297-1.298-6.36l-.25-.957c-.466-1.791-.891-3.423-1.147-4.866-.148-.835-.218-1.497-.22-2 0-.446.054-.615.052-.616l-.008.019A40.486 40.486 0 0090.625 50z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M32.813 56.25a4.687 4.687 0 110-9.375 4.687 4.687 0 010 9.375zM67.188 56.25a4.687 4.687 0 110-9.375 4.687 4.687 0 010 9.375zM50 56.25a4.687 4.687 0 110-9.375 4.687 4.687 0 010 9.375z" })));
});
const MemoForwardRef = React.memo(SvgCommentDotsRightOutlined);
MemoForwardRef.displayName = "CommentDotsRight";
export default withSystemIcon(MemoForwardRef, "SvgCommentDotsRightOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CommentDotsRightOutlined.js.map