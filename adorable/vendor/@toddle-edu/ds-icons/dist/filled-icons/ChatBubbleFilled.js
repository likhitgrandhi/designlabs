import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgChatBubbleFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M16 3c7.18 0 13 5.82 13 13 0 1.933-.422 3.768-1.179 5.417l.972 6.254a1 1 0 01-1.125 1.143l-6.464-.897A12.957 12.957 0 0116 29C8.82 29 3 23.18 3 16S8.82 3 16 3zm-5 15a1 1 0 100 2h10a1 1 0 100-2H11zm0-6a1 1 0 100 2h10a1 1 0 100-2H11z" })));
});
const MemoForwardRef = React.memo(SvgChatBubbleFilled);
MemoForwardRef.displayName = "ChatBubble";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=ChatBubbleFilled.js.map