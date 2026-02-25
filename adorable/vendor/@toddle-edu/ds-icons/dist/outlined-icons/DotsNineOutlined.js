import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDotsNineOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M12.5 18.75a6.25 6.25 0 1012.5 0 6.25 6.25 0 00-12.5 0zM12.5 81.25a6.25 6.25 0 1012.5 0 6.25 6.25 0 00-12.5 0zM43.75 81.25a6.25 6.25 0 1012.5 0 6.25 6.25 0 00-12.5 0zM81.25 87.5a6.25 6.25 0 110-12.5 6.25 6.25 0 010 12.5zM50 25a6.25 6.25 0 110-12.5A6.25 6.25 0 0150 25zM75 18.75a6.25 6.25 0 1012.5 0 6.25 6.25 0 00-12.5 0zM18.75 56.25a6.25 6.25 0 110-12.5 6.25 6.25 0 010 12.5zM43.75 50a6.25 6.25 0 1012.5 0 6.25 6.25 0 00-12.5 0zM81.25 56.25a6.25 6.25 0 110-12.5 6.25 6.25 0 010 12.5z" })));
});
const MemoForwardRef = React.memo(SvgDotsNineOutlined);
MemoForwardRef.displayName = "DotsNine";
export default withSystemIcon(MemoForwardRef, "SvgDotsNineOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DotsNineOutlined.js.map