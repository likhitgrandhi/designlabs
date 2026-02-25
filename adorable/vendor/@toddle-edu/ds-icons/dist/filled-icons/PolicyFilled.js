import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgPolicyFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M51.666 6.5a9.375 9.375 0 00-3.332 0l-31.25 5.643a9.375 9.375 0 00-7.709 9.225V41.41a53.125 53.125 0 0031.269 48.42l8.07 3.643a3.125 3.125 0 002.572 0l8.07-3.643a53.125 53.125 0 0031.269-48.42V21.368a9.375 9.375 0 00-7.71-9.225L51.666 6.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPolicyFilled);
MemoForwardRef.displayName = "Policy";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=PolicyFilled.js.map