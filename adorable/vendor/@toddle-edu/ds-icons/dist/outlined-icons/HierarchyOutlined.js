import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHierarchyOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M5.5 22a.5.5 0 00-.5.5v4a.5.5 0 00.5.5h4a.5.5 0 00.5-.5v-4a.5.5 0 00-.5-.5h-4zm6.5 5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2h5a2 2 0 012 2v5zM22.5 22a.5.5 0 00-.5.5v4a.5.5 0 00.5.5h4a.5.5 0 00.5-.5v-4a.5.5 0 00-.5-.5h-4zm6.5 5a2 2 0 01-2 2h-5a2 2 0 01-2-2v-5a2 2 0 012-2h5a2 2 0 012 2v5zM14 5a.5.5 0 00-.5.5v4a.5.5 0 00.5.5h4a.5.5 0 00.5-.5v-4A.5.5 0 0018 5h-4zm6.5 5a2 2 0 01-2 2h-5a2 2 0 01-2-2V5a2 2 0 012-2h5a2 2 0 012 2v5z" }),
        React.createElement("path", { d: "M23.5 17h-15v4.5h-2V17a2 2 0 012-2H15v-5h2v5h6.5a2 2 0 012 2v4h-2v-4z" })));
});
const MemoForwardRef = React.memo(SvgHierarchyOutlined);
MemoForwardRef.displayName = "Hierarchy";
export default withSystemIcon(MemoForwardRef, "SvgHierarchyOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HierarchyOutlined.js.map