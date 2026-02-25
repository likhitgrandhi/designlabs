import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgNoteEditOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M27.293 19.207a1.122 1.122 0 00-1.586 0L18.5 26.414V28h1.587l7.206-7.206a1.123 1.123 0 000-1.587zm1.414-1.415a3.123 3.123 0 010 4.416l-7.5 7.5A1 1 0 0120.5 30h-3a1 1 0 01-1-1v-3a1 1 0 01.293-.707l7.5-7.5a3.122 3.122 0 014.414 0z" }),
        React.createElement("path", { d: "M27.207 22.293l-1.414 1.414-3-3 1.414-1.414 3 3zM6 25V7a3 3 0 013-3h14a3 3 0 013 3v6a1 1 0 102 0V7a5 5 0 00-5-5H9a5 5 0 00-5 5v18a5 5 0 005 5h4a1 1 0 100-2H9a3 3 0 01-3-3z" }),
        React.createElement("path", { d: "M21 15a1 1 0 110 2H11a1 1 0 110-2h10zM15 20a1 1 0 110 2h-4a1 1 0 110-2h4zM21 10a1 1 0 110 2H11a1 1 0 110-2h10z" })));
});
const MemoForwardRef = React.memo(SvgNoteEditOutlined);
MemoForwardRef.displayName = "NoteEdit";
export default withSystemIcon(MemoForwardRef, "SvgNoteEditOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=NoteEditOutlined.js.map