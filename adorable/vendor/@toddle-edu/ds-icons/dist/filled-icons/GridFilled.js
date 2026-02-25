import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgGridFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M5 3a2 2 0 00-2 2v7a2 2 0 002 2h7a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 18a2 2 0 00-2 2v7a2 2 0 002 2h7a2 2 0 002-2v-7a2 2 0 00-2-2H5zM20 3a2 2 0 00-2 2v7a2 2 0 002 2h7a2 2 0 002-2V5a2 2 0 00-2-2h-7zM20 18a2 2 0 00-2 2v7a2 2 0 002 2h7a2 2 0 002-2v-7a2 2 0 00-2-2h-7z" })));
});
const MemoForwardRef = React.memo(SvgGridFilled);
MemoForwardRef.displayName = "Grid";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=GridFilled.js.map