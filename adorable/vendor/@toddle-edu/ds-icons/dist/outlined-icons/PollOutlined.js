import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPollOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M22 12l.102-.005a1 1 0 000-1.99L22 10H10a1 1 0 100 2h12zM18 17l.102-.005a1 1 0 000-1.99L18 15h-8a1 1 0 100 2h8zM15 22l.102-.005a1 1 0 000-1.99L15 20h-5a1 1 0 100 2h5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M24 29l.257-.007a5 5 0 004.736-4.736L29 24V8a5 5 0 00-4.743-4.993L24 3H8a5 5 0 00-5 5v16l.007.257A5 5 0 008 29h16zM8 27a3 3 0 01-2.996-2.846L5 24V8a3 3 0 013-3h16l.154.004a3 3 0 012.842 2.842L27 8v16l-.004.154a3 3 0 01-2.842 2.842L24 27H8z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPollOutlined);
MemoForwardRef.displayName = "Poll";
export default withSystemIcon(MemoForwardRef, "SvgPollOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PollOutlined.js.map