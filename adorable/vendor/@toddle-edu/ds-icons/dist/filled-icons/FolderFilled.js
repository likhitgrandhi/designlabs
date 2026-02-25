import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgFolderFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M6.25 28.125c0-8.63 6.996-15.625 15.625-15.625h16.161a6.25 6.25 0 014.42 1.83L50 21.876h28.125c8.63 0 15.625 6.996 15.625 15.625v34.375c0 8.63-6.996 15.625-15.625 15.625h-56.25c-8.63 0-15.625-6.996-15.625-15.625v-43.75z" })));
});
const MemoForwardRef = React.memo(SvgFolderFilled);
MemoForwardRef.displayName = "Folder";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=FolderFilled.js.map