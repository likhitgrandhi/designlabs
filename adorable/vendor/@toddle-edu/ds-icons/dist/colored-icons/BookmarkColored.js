import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgBookmarkColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#FFAB00", d: "M9 4a3 3 0 00-3 3v19.571c0 1.786 2.163 2.677 3.42 1.408L16 21.343l6.58 6.636c1.257 1.269 3.42.378 3.42-1.408V7a3 3 0 00-3-3H9z" })));
});
const MemoForwardRef = React.memo(SvgBookmarkColored);
MemoForwardRef.displayName = "Bookmark";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=BookmarkColored.js.map