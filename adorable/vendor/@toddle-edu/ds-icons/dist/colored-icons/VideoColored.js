import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgVideoColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#fff", d: "M7 6a4 4 0 00-4 4v12a4 4 0 004 4h12a4 4 0 004-4v-5l4.293 4.293c.63.63 1.707.184 1.707-.707v-9.451a1 1 0 00-1.64-.768L23 14v-4a4 4 0 00-4-4H7z" }),
        React.createElement("path", { fill: "#FE6784", fillRule: "evenodd", d: "M7 5a5 5 0 00-5 5v12a5 5 0 005 5h12a5 5 0 005-5v-2.586L26.586 22c1.26 1.26 3.414.368 3.414-1.414v-9.451c0-1.696-1.978-2.622-3.28-1.536L24 11.865V10a5 5 0 00-5-5H7zm17 9.468v2.118l4 4v-9.451l-4 3.333zM22 10a3 3 0 00-3-3H7a3 3 0 00-3 3v12a3 3 0 003 3h12a3 3 0 003-3V10z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgVideoColored);
MemoForwardRef.displayName = "Video";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=VideoColored.js.map