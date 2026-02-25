import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgGoalsTickOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 33", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M28 16.5c0 6.627-5.373 12-12 12s-12-5.373-12-12 5.373-12 12-12c2.68 0 5.154.878 7.151 2.362l1.427-1.427A13.94 13.94 0 0016 2.5c-7.732 0-14 6.268-14 14s6.268 14 14 14 14-6.268 14-14c0-2.32-.565-4.51-1.564-6.437l-1.497 1.497A11.957 11.957 0 0128 16.5zm-.485-10.466a1 1 0 01.449 1.673l-11.5 11.5a.995.995 0 01-.884.277.995.995 0 01-.514-.26l-2.7-2.571a1 1 0 011.38-1.449l1.993 1.899 4.671-4.671 1.415-1.415 2.83-2.83 1.414-1.414.48-.48a.996.996 0 01.966-.26zm-7.239 3.703a8 8 0 103.521 4.964L22 16.5v.001a6 6 0 11-3.186-5.3l1.462-1.463z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgGoalsTickOutlined);
MemoForwardRef.displayName = "GoalsTick";
export default withSystemIcon(MemoForwardRef, "SvgGoalsTickOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=GoalsTickOutlined.js.map