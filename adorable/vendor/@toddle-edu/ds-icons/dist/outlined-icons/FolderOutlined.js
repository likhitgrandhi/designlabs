import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgFolderOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M16 8a2 2 0 01-1.414-.586L12.172 5H6a2 2 0 00-2 2v16a2 2 0 002 2h20a2 2 0 002-2V10a2 2 0 00-2-2H16zm0-2l-2.414-2.414A2 2 0 0012.172 3H6a4 4 0 00-4 4v16a4 4 0 004 4h20a4 4 0 004-4V10a4 4 0 00-4-4H16z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgFolderOutlined);
MemoForwardRef.displayName = "Folder";
export default withSystemIcon(MemoForwardRef, "SvgFolderOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=FolderOutlined.js.map