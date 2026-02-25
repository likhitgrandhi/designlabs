import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgCaretRightFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M63.415 47.79a3.125 3.125 0 010 4.42L45.96 69.665c-1.969 1.969-5.335.575-5.335-2.21v-34.91c0-2.785 3.366-4.179 5.335-2.21L63.415 47.79z" })));
});
const MemoForwardRef = React.memo(SvgCaretRightFilled);
MemoForwardRef.displayName = "CaretRight";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=CaretRightFilled.js.map