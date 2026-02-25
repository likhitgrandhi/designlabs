import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgMoveArrowsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 37.5a3.125 3.125 0 01-3.125-3.125V16.919l-7.165 7.166a3.125 3.125 0 11-4.42-4.42L47.787 7.168A3.115 3.115 0 0150 6.25a3.116 3.116 0 012.21.915l12.5 12.5a3.125 3.125 0 11-4.42 4.42l-7.165-7.166v17.456c0 1.726-1.4 3.125-3.125 3.125zM80.335 35.29a3.125 3.125 0 10-4.42 4.42l7.166 7.165H65.625a3.125 3.125 0 100 6.25h17.456l-7.166 7.165a3.125 3.125 0 104.42 4.42l12.497-12.498.02-.02a3.115 3.115 0 00.898-2.221 3.116 3.116 0 00-.915-2.18l-12.5-12.5zM46.875 83.08V65.626a3.125 3.125 0 116.25 0v17.456l7.165-7.166a3.125 3.125 0 114.42 4.42l-12.5 12.5a3.116 3.116 0 01-2.21.915c-.85 0-1.622-.34-2.186-.891l-.027-.027L35.29 80.335a3.125 3.125 0 114.42-4.42l7.165 7.166zM37.5 50c0 1.726-1.4 3.125-3.125 3.125H16.919l7.166 7.165a3.125 3.125 0 11-4.42 4.42L7.168 52.213l-.027-.027A3.114 3.114 0 016.25 50a3.116 3.116 0 01.915-2.21l12.5-12.5a3.125 3.125 0 114.42 4.42l-7.166 7.165h17.456c1.726 0 3.125 1.4 3.125 3.125z" })));
});
const MemoForwardRef = React.memo(SvgMoveArrowsOutlined);
MemoForwardRef.displayName = "MoveArrows";
export default withSystemIcon(MemoForwardRef, "SvgMoveArrowsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=MoveArrowsOutlined.js.map