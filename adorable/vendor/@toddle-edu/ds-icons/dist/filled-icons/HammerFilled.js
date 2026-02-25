import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgHammerFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M16 2c7.732 0 14 6.268 14 14s-6.268 14-14 14S2 23.732 2 16 8.268 2 16 2zm.364 6.586a2 2 0 00-2.829 0L12.121 10a2 2 0 000 2.828l2.828 2.828-5.656 5.658a1 1 0 101.414 1.413l5.656-5.657 2.83 2.83a2 2 0 002.827 0l1.415-1.415a2 2 0 000-2.828l-7.07-7.071z" })));
});
const MemoForwardRef = React.memo(SvgHammerFilled);
MemoForwardRef.displayName = "Hammer";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=HammerFilled.js.map