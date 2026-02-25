import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgSinglePointRubricFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", null,
            React.createElement("path", { fillRule: "evenodd", d: "M3 6a3 3 0 013-3h20a3 3 0 013 3v20a3 3 0 01-3 3H6a3 3 0 01-3-3V6zm2 13h22v-6H5v6zm0 2v5a1 1 0 001 1h20a1 1 0 001-1v-5H5zM27 6v5H5V6a1 1 0 011-1h20a1 1 0 011 1z", clipRule: "evenodd" }),
            React.createElement("path", { d: "M6 7a1 1 0 011-1h18a1 1 0 011 1v2a1 1 0 01-1 1H7a1 1 0 01-1-1V7zM6 15a1 1 0 011-1h18a1 1 0 011 1v2a1 1 0 01-1 1H7a1 1 0 01-1-1v-2zM6 23a1 1 0 011-1h18a1 1 0 011 1v2a1 1 0 01-1 1H7a1 1 0 01-1-1v-2z" }))));
});
const MemoForwardRef = React.memo(SvgSinglePointRubricFilled);
MemoForwardRef.displayName = "SinglePointRubric";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=SinglePointRubricFilled.js.map