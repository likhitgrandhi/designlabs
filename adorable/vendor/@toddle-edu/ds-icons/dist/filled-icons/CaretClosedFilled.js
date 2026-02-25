import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgCaretClosedFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M47.79 20.96a3.125 3.125 0 014.42 0l17.455 17.455c1.969 1.969.574 5.335-2.21 5.335h-34.91c-2.785 0-4.18-3.366-2.21-5.335L47.79 20.96zM47.79 79.04a3.125 3.125 0 004.42 0l17.455-17.455c1.969-1.97.574-5.335-2.21-5.335h-34.91c-2.785 0-4.18 3.366-2.21 5.335L47.79 79.04z" })));
});
const MemoForwardRef = React.memo(SvgCaretClosedFilled);
MemoForwardRef.displayName = "CaretClosed";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=CaretClosedFilled.js.map