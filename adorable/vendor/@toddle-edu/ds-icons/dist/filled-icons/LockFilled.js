import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgLockFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M28.125 28.125C28.125 16.044 37.919 6.25 50 6.25s21.875 9.794 21.875 21.875v4.556C84.553 36.663 93.75 48.507 93.75 62.5c0 17.259-13.991 31.25-31.25 31.25h-25c-17.259 0-31.25-13.991-31.25-31.25 0-13.993 9.197-25.837 21.875-29.82v-4.555zm37.5 0v3.125h-31.25v-3.125c0-8.63 6.996-15.625 15.625-15.625 8.63 0 15.625 6.996 15.625 15.625zM50 71.875a4.688 4.688 0 110-9.375 4.688 4.688 0 010 9.375z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgLockFilled);
MemoForwardRef.displayName = "Lock";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=LockFilled.js.map