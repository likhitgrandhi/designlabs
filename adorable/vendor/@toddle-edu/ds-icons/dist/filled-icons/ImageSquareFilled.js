import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgImageSquareFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M16 11a2 2 0 114 0 2 2 0 01-4 0z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M3 8a5 5 0 015-5h16a5 5 0 015 5v16a5 5 0 01-5 5H8a5 5 0 01-5-5V8zm24 8.634l.006.007v2.858l-3.305-3.36a1 1 0 00-1.42-.006l-2.631 2.631a.333.333 0 000 .472l2.057 2.057a1 1 0 01-1.414 1.414l-9.637-9.637a1 1 0 00-1.388-.026l-4.273 3.948v-2.706L5 14.282V8a3 3 0 013-3h16a3 3 0 013 3v8.634z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgImageSquareFilled);
MemoForwardRef.displayName = "ImageSquare";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=ImageSquareFilled.js.map