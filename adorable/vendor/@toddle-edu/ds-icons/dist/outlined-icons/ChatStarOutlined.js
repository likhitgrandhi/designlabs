import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChatStarOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M2 21V7a5 5 0 015-5h13.846l.102.005a1 1 0 010 1.99L20.846 4H7a3 3 0 00-3 3v14a3 3 0 003 3h4.172a3 3 0 012.121.879L16 27.586l2.707-2.707a3 3 0 012.121-.88H25a3 3 0 003-3v-9.9a1 1 0 012 0V21a5 5 0 01-5 5h-4.172a1 1 0 00-.707.294l-3.414 3.414a1 1 0 01-1.414 0l-3.414-3.414a1 1 0 00-.707-.293H7a5 5 0 01-5-5z" }),
        React.createElement("path", { d: "M20 11.6a1 1 0 110 2h-8a1 1 0 110-2h8zM20 16.6a1 1 0 110 2h-8a1 1 0 110-2h8zM26.285 2.03a.467.467 0 01.875 0l.047.127a3.733 3.733 0 002.206 2.206l.127.047a.467.467 0 010 .875l-.127.047a3.733 3.733 0 00-2.206 2.206l-.047.127a.467.467 0 01-.875 0l-.047-.127a3.733 3.733 0 00-2.206-2.206l-.127-.047a.467.467 0 010-.875l.127-.047a3.733 3.733 0 002.206-2.206l.047-.126z" }),
        React.createElement("path", { d: "M26.285 2.03a.467.467 0 01.875 0l.047.127a3.733 3.733 0 002.206 2.206l.127.047a.467.467 0 010 .875l-.127.047-.19.076a3.733 3.733 0 00-2.016 2.13l-.047.127-.033.071a.467.467 0 01-.809 0l-.033-.071-.047-.127a3.733 3.733 0 00-2.206-2.206l-.127-.047a.467.467 0 010-.875l.127-.047c.087-.032.171-.068.254-.106l-.147.395.072.196.25-.678a3.731 3.731 0 001.701-1.823l.076-.19.047-.126zm.438 2.373a5.33 5.33 0 01-.445.445c.157.139.306.287.445.443.139-.156.287-.304.443-.443a5.338 5.338 0 01-.443-.445zm-2.512.445l-.072-.196.147-.395c.06-.027.118-.057.176-.087l-.251.678z" })));
});
const MemoForwardRef = React.memo(SvgChatStarOutlined);
MemoForwardRef.displayName = "ChatStar";
export default withSystemIcon(MemoForwardRef, "SvgChatStarOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChatStarOutlined.js.map