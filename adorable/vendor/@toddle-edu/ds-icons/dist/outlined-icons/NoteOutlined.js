import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgNoteOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M28.125 31.25c0-1.726 1.4-3.125 3.125-3.125h37.5a3.125 3.125 0 110 6.25h-37.5a3.125 3.125 0 01-3.125-3.125zM31.25 43.75a3.125 3.125 0 100 6.25h25a3.125 3.125 0 100-6.25h-25z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M90.625 25c0-8.63-6.996-15.625-15.625-15.625H25C16.37 9.375 9.375 16.371 9.375 25v50c0 8.63 6.995 15.625 15.625 15.625h37.5a3.126 3.126 0 002.21-.915l25-25c.586-.586.915-1.381.915-2.21V25zm-75 50A9.375 9.375 0 0025 84.375h34.375V68.75a9.375 9.375 0 019.375-9.375h15.625V25A9.375 9.375 0 0075 15.625H25A9.375 9.375 0 0015.625 25v50zm64.33-9.375H68.75a3.125 3.125 0 00-3.125 3.125v11.206l14.33-14.331z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgNoteOutlined);
MemoForwardRef.displayName = "Note";
export default withSystemIcon(MemoForwardRef, "SvgNoteOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=NoteOutlined.js.map