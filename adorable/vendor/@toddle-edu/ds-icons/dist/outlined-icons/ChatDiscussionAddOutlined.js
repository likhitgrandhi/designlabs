import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChatDiscussionAddOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6 11a5 5 0 015-5h14a5 5 0 015 5v10.7a5 5 0 01-5 5h-2.872a1 1 0 00-.707.293l-2.714 2.714a1 1 0 01-1.414 0l-2.714-2.714a1 1 0 00-.707-.293H11a5 5 0 01-5-5V11zm5-3a3 3 0 00-3 3v10.7a3 3 0 003 3h2.872a3 3 0 012.12.879L18 27.586l2.007-2.007a3 3 0 012.121-.879H25a3 3 0 003-3V11a3 3 0 00-3-3H11z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M18 12a1 1 0 011 1v8a1 1 0 11-2 0v-8a1 1 0 011-1z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M13 17a1 1 0 011-1h8a1 1 0 110 2h-8a1 1 0 01-1-1zM2 9a7 7 0 017-7h12a1 1 0 110 2H9a5 5 0 00-5 5v9a1 1 0 11-2 0V9z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgChatDiscussionAddOutlined);
MemoForwardRef.displayName = "ChatDiscussionAdd";
export default withSystemIcon(MemoForwardRef, "SvgChatDiscussionAddOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChatDiscussionAddOutlined.js.map