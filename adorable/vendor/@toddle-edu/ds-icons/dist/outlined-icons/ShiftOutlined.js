import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgShiftOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M15.293 6.293a1 1 0 011.414 0l9 9A1 1 0 0125 17h-3.5v8a1 1 0 01-1 1h-9a1 1 0 01-1-1v-8H7a1 1 0 01-.707-1.707l9-9zM9.414 15H11.5a1 1 0 011 1v8h7v-8a1 1 0 011-1h2.086L16 8.414 9.414 15z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgShiftOutlined);
MemoForwardRef.displayName = "Shift";
export default withSystemIcon(MemoForwardRef, "SvgShiftOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ShiftOutlined.js.map