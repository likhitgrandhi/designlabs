import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCommentQuestionMarkOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M28 7a3 3 0 00-3-3H7a3 3 0 00-3 3v14a3 3 0 003 3h4.593a3 3 0 012.258 1.024L16 27.48l2.15-2.456A3 3 0 0120.406 24H25a3 3 0 003-3V7zm2 14a5 5 0 01-5 5h-4.593a1 1 0 00-.752.342l-2.902 3.316a1.001 1.001 0 01-1.506 0l-2.902-3.316a1 1 0 00-.752-.342H7a5 5 0 01-5-5V7a5 5 0 015-5h18a5 5 0 015 5v14z" }),
        React.createElement("path", { d: "M15 15.5v-.667c0-.866.388-1.572.834-2.107.442-.53.997-.96 1.463-1.293.457-.327.703-.79.703-1.266 0-.813-.781-1.667-2-1.667-1.219 0-2 .854-2 1.667a1 1 0 01-2 0C12 8.034 13.905 6.5 16 6.5c2.095 0 4 1.534 4 3.667 0 1.205-.63 2.242-1.54 2.893-.432.309-.817.62-1.09.947-.268.321-.37.588-.37.826v.667a1 1 0 11-2 0zM14.5 20a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0z" })));
});
const MemoForwardRef = React.memo(SvgCommentQuestionMarkOutlined);
MemoForwardRef.displayName = "CommentQuestionMark";
export default withSystemIcon(MemoForwardRef, "SvgCommentQuestionMarkOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CommentQuestionMarkOutlined.js.map