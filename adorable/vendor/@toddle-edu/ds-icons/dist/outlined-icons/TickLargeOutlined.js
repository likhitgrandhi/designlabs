import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTickLargeOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M89.71 22.79a3.125 3.125 0 010 4.42l-50 50a3.125 3.125 0 01-4.42 0l-25-25a3.125 3.125 0 114.42-4.42L37.5 70.58l47.79-47.79a3.125 3.125 0 014.42 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTickLargeOutlined);
MemoForwardRef.displayName = "TickLarge";
export default withSystemIcon(MemoForwardRef, "SvgTickLargeOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TickLargeOutlined.js.map