import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPuzzleLineOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M27.055 12.107c1.75.304 3.078 1.811 3.078 3.626v.396c0 1.814-1.329 3.32-3.078 3.625v4.008c0 1.57-1.289 2.842-2.878 2.842h-4.031C19.904 28.518 18.252 30 16.248 30c-2.004 0-3.656-1.482-3.898-3.396H8.32c-1.59 0-2.877-1.272-2.878-2.842v-4c-1.874-.294-3.308-1.897-3.308-3.831 0-1.935 1.433-3.539 3.308-3.833V8.1c0-1.57 1.288-2.842 2.878-2.842h4.05C12.673 3.41 14.293 2 16.25 2c1.955 0 3.575 1.41 3.877 3.258h4.051c1.59 0 2.878 1.273 2.878 2.842v4.007zM14.284 6.062c0 .628-.516 1.136-1.152 1.136H8.32a.907.907 0 00-.913.902v4.694c0 .66-.543 1.196-1.211 1.196h-.132c-1.085 0-1.965.87-1.965 1.94 0 1.073.88 1.941 1.965 1.941h.132c.668 0 1.211.536 1.211 1.196v4.695c0 .498.409.901.913.901h4.537c.788 0 1.427.631 1.428 1.41v.046c0 1.072.88 1.94 1.964 1.94 1.085 0 1.965-.869 1.965-1.94v-.047c0-.778.639-1.409 1.427-1.409h4.537a.908.908 0 00.913-.9v-4.594c0-.717.589-1.298 1.314-1.298l.18-.008a1.752 1.752 0 001.584-1.734v-.396c0-.963-.79-1.743-1.764-1.743-.726 0-1.313-.58-1.314-1.297V8.1a.908.908 0 00-.913-.902h-4.813c-.636 0-1.15-.508-1.15-1.136v-.18c0-1.072-.88-1.941-1.966-1.941-1.085 0-1.965.868-1.965 1.94v.181z" }),
        React.createElement("path", { d: "M20.669 12.664c.543 0 .982.435.982.97 0 .536-.44.97-.982.97h-8.842a.976.976 0 01-.983-.97c0-.535.44-.97.983-.97h8.842zM20.669 17.516c.543 0 .982.434.982.97s-.44.97-.982.97h-8.842a.976.976 0 01-.983-.97c0-.536.44-.97.983-.97h8.842z" })));
});
const MemoForwardRef = React.memo(SvgPuzzleLineOutlined);
MemoForwardRef.displayName = "PuzzleLine";
export default withSystemIcon(MemoForwardRef, "SvgPuzzleLineOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PuzzleLineOutlined.js.map