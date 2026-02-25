import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDotsHorizontalOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M18.75 56.25a6.25 6.25 0 100-12.5 6.25 6.25 0 000 12.5zM81.25 56.25a6.25 6.25 0 100-12.5 6.25 6.25 0 000 12.5zM56.25 50a6.25 6.25 0 11-12.5 0 6.25 6.25 0 0112.5 0z" })));
});
const MemoForwardRef = React.memo(SvgDotsHorizontalOutlined);
MemoForwardRef.displayName = "DotsHorizontal";
export default withSystemIcon(MemoForwardRef, "SvgDotsHorizontalOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DotsHorizontalOutlined.js.map