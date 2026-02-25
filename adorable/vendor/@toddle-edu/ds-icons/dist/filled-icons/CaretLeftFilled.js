import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgCaretLeftFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M39.71 47.79a3.125 3.125 0 000 4.42l17.455 17.455c1.969 1.969 5.335.575 5.335-2.21v-34.91c0-2.785-3.366-4.179-5.335-2.21L39.71 47.79z" })));
});
const MemoForwardRef = React.memo(SvgCaretLeftFilled);
MemoForwardRef.displayName = "CaretLeft";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=CaretLeftFilled.js.map