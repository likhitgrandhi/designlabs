import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgFolderColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#A3A3F5", d: "M2 9a4 4 0 014-4h5.172a2 2 0 011.414.586L15 8h11a4 4 0 014 4v12a4 4 0 01-4 4H6a4 4 0 01-4-4V9z" }),
        React.createElement("path", { fill: "#C5C5FC", d: "M2 8a4 4 0 014-4h5.172a2 2 0 011.414.586L15 7h11a4 4 0 014 4v12a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" })));
});
const MemoForwardRef = React.memo(SvgFolderColored);
MemoForwardRef.displayName = "Folder";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=FolderColored.js.map