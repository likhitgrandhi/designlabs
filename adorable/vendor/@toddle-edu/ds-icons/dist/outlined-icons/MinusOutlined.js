import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgMinusOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 50c0-1.726 1.4-3.125 3.125-3.125h75a3.125 3.125 0 110 6.25h-75A3.125 3.125 0 019.375 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgMinusOutlined);
MemoForwardRef.displayName = "Minus";
export default withSystemIcon(MemoForwardRef, "SvgMinusOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=MinusOutlined.js.map