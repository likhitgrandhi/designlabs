import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgClipboardTickFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M12 3a3 3 0 00-3 3 4 4 0 00-4 4v16a4 4 0 004 4h14a4 4 0 004-4V10a4 4 0 00-4-4 3 3 0 00-3-3h-8zm9 3a1 1 0 00-1-1h-8a1 1 0 100 2h8a1 1 0 001-1zm.707 8.707a1 1 0 00-1.414-1.414L14 19.586l-2.293-2.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l7-7z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgClipboardTickFilled);
MemoForwardRef.displayName = "ClipboardTick";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=ClipboardTickFilled.js.map