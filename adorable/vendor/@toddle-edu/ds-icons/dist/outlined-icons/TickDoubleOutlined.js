import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTickDoubleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M92.835 33.46a3.125 3.125 0 10-4.42-4.42L50 67.456l-6.518-6.519L70.96 33.46a3.125 3.125 0 10-4.42-4.42L28.125 67.456l-16.54-16.54a3.125 3.125 0 10-4.42 4.419l18.75 18.75a3.125 3.125 0 004.42 0l8.727-8.728 8.728 8.728a3.125 3.125 0 004.42 0L92.835 33.46z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTickDoubleOutlined);
MemoForwardRef.displayName = "TickDouble";
export default withSystemIcon(MemoForwardRef, "SvgTickDoubleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TickDoubleOutlined.js.map