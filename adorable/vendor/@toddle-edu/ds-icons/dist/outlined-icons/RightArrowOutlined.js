import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgRightArrowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M64.71 22.79a3.125 3.125 0 10-4.42 4.42l19.666 19.665H12.5a3.125 3.125 0 100 6.25h67.456L60.29 72.79a3.125 3.125 0 104.42 4.42L89.708 52.21l.012-.011a3.115 3.115 0 00.905-2.23 3.114 3.114 0 00-.915-2.18l-25-25z" })));
});
const MemoForwardRef = React.memo(SvgRightArrowOutlined);
MemoForwardRef.displayName = "RightArrow";
export default withSystemIcon(MemoForwardRef, "SvgRightArrowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=RightArrowOutlined.js.map