import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgJournalOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M3 7a5 5 0 015-5h16a5 5 0 015 5v18a5 5 0 01-5 5H8a5 5 0 01-5-5V7zm5-3a3 3 0 00-3 3v18a3 3 0 003 3h16a3 3 0 003-3V7a3 3 0 00-3-3H8z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M3 7a5 5 0 015-5h16a5 5 0 015 5v10a7 7 0 01-7 7H3V7zm5-3a3 3 0 00-3 3v15h17a5 5 0 005-5V7a3 3 0 00-3-3H8z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M10.636 11a1 1 0 011-1h8.728a1 1 0 110 2h-8.728a1 1 0 01-1-1z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgJournalOutlined);
MemoForwardRef.displayName = "Journal";
export default withSystemIcon(MemoForwardRef, "SvgJournalOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=JournalOutlined.js.map