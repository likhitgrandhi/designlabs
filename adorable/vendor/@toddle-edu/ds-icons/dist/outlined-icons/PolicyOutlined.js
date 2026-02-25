import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPolicyOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50.555 12.65a3.125 3.125 0 00-1.11 0l-31.25 5.643a3.125 3.125 0 00-2.57 3.075V41.41a46.875 46.875 0 0027.59 42.724L50 87.196l6.785-3.062a46.875 46.875 0 0027.59-42.724V21.368a3.125 3.125 0 00-2.57-3.075l-31.25-5.642zm-2.22-6.15a9.375 9.375 0 013.33 0l31.25 5.643a9.375 9.375 0 017.71 9.225V41.41a53.125 53.125 0 01-31.269 48.42l-8.07 3.643a3.126 3.126 0 01-2.572 0l-8.07-3.643A53.125 53.125 0 019.375 41.41V21.367a9.375 9.375 0 017.71-9.225L48.334 6.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPolicyOutlined);
MemoForwardRef.displayName = "Policy";
export default withSystemIcon(MemoForwardRef, "SvgPolicyOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PolicyOutlined.js.map