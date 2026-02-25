import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSelectAllOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M25 9H11a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V11a2 2 0 00-2-2zM11 7a4 4 0 00-4 4v14a4 4 0 004 4h14a4 4 0 004-4V11a4 4 0 00-4-4H11z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M3 8a5 5 0 015-5h12a1 1 0 110 2H8a3 3 0 00-3 3v12a1 1 0 11-2 0V8zM23.707 14.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414L17 19.586l5.293-5.293a1 1 0 011.414 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSelectAllOutlined);
MemoForwardRef.displayName = "SelectAll";
export default withSystemIcon(MemoForwardRef, "SvgSelectAllOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SelectAllOutlined.js.map