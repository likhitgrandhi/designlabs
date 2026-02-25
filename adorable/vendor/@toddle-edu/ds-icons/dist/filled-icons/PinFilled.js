import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgPinFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M57.165 11.585a3.125 3.125 0 114.42-4.42l31.25 31.25a3.125 3.125 0 11-4.42 4.42l-.915-.916-19.262 19.263c3.465 5.478 2.81 12.814-1.966 17.59l-7.812 7.813a3.125 3.125 0 01-4.42 0L35.938 68.482 17.834 86.585a3.125 3.125 0 11-4.42-4.42l18.103-18.103L13.415 45.96a3.125 3.125 0 010-4.42l7.813-7.812c4.776-4.776 12.112-5.431 17.59-1.966L58.081 12.5l-.916-.915z" })));
});
const MemoForwardRef = React.memo(SvgPinFilled);
MemoForwardRef.displayName = "Pin";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=PinFilled.js.map