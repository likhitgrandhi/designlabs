import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDotsVerticalOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M43.75 18.75a6.25 6.25 0 1012.5 0 6.25 6.25 0 00-12.5 0zM43.75 81.25a6.25 6.25 0 1012.5 0 6.25 6.25 0 00-12.5 0zM50 56.25a6.25 6.25 0 110-12.5 6.25 6.25 0 010 12.5z" })));
});
const MemoForwardRef = React.memo(SvgDotsVerticalOutlined);
MemoForwardRef.displayName = "DotsVertical";
export default withSystemIcon(MemoForwardRef, "SvgDotsVerticalOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DotsVerticalOutlined.js.map