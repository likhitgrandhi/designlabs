import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgJournalAddOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M28.125 6.25c-8.63 0-15.625 6.996-15.625 15.625v56.25c0 8.63 6.996 15.625 15.625 15.625H50a3.125 3.125 0 100-6.25H28.125a9.375 9.375 0 01-9.375-9.375h15.625a3.125 3.125 0 100-6.25H18.75v-50a9.375 9.375 0 019.375-9.375h43.75a9.375 9.375 0 019.375 9.375V56.25a3.125 3.125 0 106.25 0V21.875c0-8.63-6.996-15.625-15.625-15.625h-43.75z" }),
        React.createElement("path", { d: "M50 75c0-1.726 1.4-3.125 3.125-3.125h12.5v-12.5a3.125 3.125 0 116.25 0v12.5h12.5a3.125 3.125 0 110 6.25h-12.5v12.5a3.125 3.125 0 11-6.25 0v-12.5h-12.5A3.125 3.125 0 0150 75z" })));
});
const MemoForwardRef = React.memo(SvgJournalAddOutlined);
MemoForwardRef.displayName = "JournalAdd";
export default withSystemIcon(MemoForwardRef, "SvgJournalAddOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=JournalAddOutlined.js.map