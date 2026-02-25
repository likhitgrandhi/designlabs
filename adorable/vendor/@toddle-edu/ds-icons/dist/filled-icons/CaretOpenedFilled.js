import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgCaretOpenedFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M47.79 44.665a3.125 3.125 0 004.42 0L69.664 27.21c1.969-1.969.574-5.335-2.21-5.335h-34.91c-2.785 0-4.18 3.366-2.21 5.335L47.79 44.665zM47.79 55.335a3.125 3.125 0 014.42 0L69.664 72.79c1.969 1.969.574 5.335-2.21 5.335h-34.91c-2.785 0-4.18-3.366-2.21-5.335L47.79 55.335z" })));
});
const MemoForwardRef = React.memo(SvgCaretOpenedFilled);
MemoForwardRef.displayName = "CaretOpened";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=CaretOpenedFilled.js.map