import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgPencilFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M25.099 16.015L12.807 28.308a1 1 0 01-.707.293h-8a1.002 1.002 0 01-1-1v-8l.004-.099c.023-.229.125-.444.289-.608L15.685 6.6l9.414 9.414zM18.564 3.723a5 5 0 017.07 0l2.343 2.343a5 5 0 010 7.07l-1.464 1.465-9.414-9.414 1.465-1.464z" })));
});
const MemoForwardRef = React.memo(SvgPencilFilled);
MemoForwardRef.displayName = "Pencil";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=PencilFilled.js.map