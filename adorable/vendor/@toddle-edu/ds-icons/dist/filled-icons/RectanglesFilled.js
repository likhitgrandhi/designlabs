import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgRectanglesFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M15 12V6a1 1 0 011-1h10a1 1 0 011 1v6a1 1 0 01-1 1H16a1 1 0 01-1-1z" }),
        React.createElement("path", { d: "M16 6v6h10V6H16zm12 6a2 2 0 01-2 2H16a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v6zM5 14V6a1 1 0 011-1h4a1 1 0 011 1v8a1 1 0 01-1 1H6a1 1 0 01-1-1z" }),
        React.createElement("path", { d: "M6 6v8h4V6H6zm6 8a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h4a2 2 0 012 2v8zM5 26v-6a1 1 0 011-1h10a1 1 0 011 1v6a1 1 0 01-1 1H6a1 1 0 01-1-1z" }),
        React.createElement("path", { d: "M6 20v6h10v-6H6zm12 6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6a2 2 0 012-2h10a2 2 0 012 2v6zM21 26v-8a1 1 0 011-1h4a1 1 0 011 1v8a1 1 0 01-1 1h-4a1 1 0 01-1-1z" }),
        React.createElement("path", { d: "M22 18v8h4v-8h-4zm6 8a2 2 0 01-2 2h-4a2 2 0 01-2-2v-8a2 2 0 012-2h4a2 2 0 012 2v8z" })));
});
const MemoForwardRef = React.memo(SvgRectanglesFilled);
MemoForwardRef.displayName = "Rectangles";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=RectanglesFilled.js.map