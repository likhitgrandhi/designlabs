import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgMoveToAssignedCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M28.818 25.693c13.424-13.424 35.19-13.424 48.614 0s13.424 35.19 0 48.614c-13.425 13.424-35.19 13.424-48.614 0a3.125 3.125 0 10-4.42 4.42c15.866 15.864 41.588 15.864 57.453 0 15.865-15.866 15.865-41.588 0-57.453-15.865-15.865-41.587-15.865-57.452 0a3.125 3.125 0 104.419 4.42z" }),
        React.createElement("path", { d: "M20.96 35.29a3.125 3.125 0 010 4.42l-7.166 7.165h33.081a3.125 3.125 0 110 6.25h-33.08l7.165 7.165a3.125 3.125 0 11-4.42 4.42L4.043 52.212l-.023-.023A3.115 3.115 0 013.125 50a3.116 3.116 0 01.915-2.21l12.5-12.5a3.125 3.125 0 014.42 0z" })));
});
const MemoForwardRef = React.memo(SvgMoveToAssignedCircleOutlined);
MemoForwardRef.displayName = "MoveToAssignedCircle";
export default withSystemIcon(MemoForwardRef, "SvgMoveToAssignedCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=MoveToAssignedCircleOutlined.js.map