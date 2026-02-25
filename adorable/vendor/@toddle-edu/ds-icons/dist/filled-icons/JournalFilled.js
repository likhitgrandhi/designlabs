import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgJournalFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M3 7a5 5 0 015-5h16a5 5 0 015 5v18a5 5 0 01-5 5H8a5 5 0 01-5-5V7zm2 17v1a3 3 0 003 3h16a3 3 0 003-3v-3.101A6.979 6.979 0 0122 24H5zm6.637-14a1 1 0 100 2h8.727a1 1 0 100-2h-8.727z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgJournalFilled);
MemoForwardRef.displayName = "Journal";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=JournalFilled.js.map