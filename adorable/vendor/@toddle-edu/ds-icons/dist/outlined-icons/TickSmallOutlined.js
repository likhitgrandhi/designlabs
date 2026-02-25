import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTickSmallOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M25.06 9.94a1.5 1.5 0 010 2.12l-10 10a1.5 1.5 0 01-2.12 0l-5-5a1.5 1.5 0 012.12-2.12L14 18.878l8.94-8.94a1.5 1.5 0 012.12 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTickSmallOutlined);
MemoForwardRef.displayName = "TickSmall";
export default withSystemIcon(MemoForwardRef, "SvgTickSmallOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TickSmallOutlined.js.map