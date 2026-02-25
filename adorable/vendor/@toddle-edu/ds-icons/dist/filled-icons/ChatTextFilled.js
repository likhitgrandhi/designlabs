import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgChatTextFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M21.875 9.375c-6.904 0-12.5 5.596-12.5 12.5v43.75c0 6.904 5.596 12.5 12.5 12.5h13.036a6.25 6.25 0 014.42 1.83L50 90.626l10.67-10.67a6.25 6.25 0 014.419-1.83h13.036c6.904 0 12.5-5.596 12.5-12.5v-43.75c0-6.904-5.596-12.5-12.5-12.5h-56.25zm6.25 25c0-1.726 1.4-3.125 3.125-3.125h37.5a3.125 3.125 0 110 6.25h-37.5a3.125 3.125 0 01-3.125-3.125zm0 18.75c0-1.726 1.4-3.125 3.125-3.125h37.5a3.125 3.125 0 110 6.25h-37.5a3.125 3.125 0 01-3.125-3.125z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgChatTextFilled);
MemoForwardRef.displayName = "ChatText";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=ChatTextFilled.js.map