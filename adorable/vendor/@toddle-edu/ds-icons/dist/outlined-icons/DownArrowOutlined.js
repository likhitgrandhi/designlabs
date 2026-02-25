import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDownArrowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M53.125 12.5a3.125 3.125 0 10-6.25 0v67.456L27.21 60.29a3.125 3.125 0 10-4.42 4.42l25 25a3.125 3.125 0 004.42 0l25-25a3.125 3.125 0 10-4.42-4.42L53.125 79.956V12.5z" })));
});
const MemoForwardRef = React.memo(SvgDownArrowOutlined);
MemoForwardRef.displayName = "DownArrow";
export default withSystemIcon(MemoForwardRef, "SvgDownArrowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DownArrowOutlined.js.map