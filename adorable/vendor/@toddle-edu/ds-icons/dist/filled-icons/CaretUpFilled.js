import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgCaretUpFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M52.21 39.71a3.125 3.125 0 00-4.42 0L30.335 57.165c-1.969 1.969-.575 5.335 2.21 5.335h34.91c2.785 0 4.179-3.366 2.21-5.335L52.21 39.71z" })));
});
const MemoForwardRef = React.memo(SvgCaretUpFilled);
MemoForwardRef.displayName = "CaretUp";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=CaretUpFilled.js.map