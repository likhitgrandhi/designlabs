import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDotsSixVerticalOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M34.375 25a6.25 6.25 0 110-12.5 6.25 6.25 0 010 12.5zM34.375 87.5a6.25 6.25 0 110-12.5 6.25 6.25 0 010 12.5zM28.125 50a6.25 6.25 0 1012.5 0 6.25 6.25 0 00-12.5 0zM65.625 87.5a6.25 6.25 0 110-12.5 6.25 6.25 0 010 12.5zM59.375 18.75a6.25 6.25 0 1012.5 0 6.25 6.25 0 00-12.5 0zM65.625 56.25a6.25 6.25 0 110-12.5 6.25 6.25 0 010 12.5z" })));
});
const MemoForwardRef = React.memo(SvgDotsSixVerticalOutlined);
MemoForwardRef.displayName = "DotsSixVertical";
export default withSystemIcon(MemoForwardRef, "SvgDotsSixVerticalOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DotsSixVerticalOutlined.js.map