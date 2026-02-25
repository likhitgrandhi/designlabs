import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTwoLeavesOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M12.324 3.976a1 1 0 011.352 0l2.74 2.512a11.053 11.053 0 013.368 5.974 9.81 9.81 0 00-4.779 2.633l-.144.144c-.312.313-.6.643-.861.988V11a1 1 0 10-2 0v13.579A10.02 10.02 0 016 15.4v-.766c0-3.098 1.3-6.054 3.584-8.147l2.74-2.512zm5.443 1.037a13.054 13.054 0 014.008 7.21l.168-.001h2.868a2.967 2.967 0 012.967 2.967v2.869a9.81 9.81 0 01-2.873 6.937l-.144.144A9.528 9.528 0 0114 27.039V29.5a1 1 0 11-2 0v-2.772c-4.777-1.693-8-6.22-8-11.327v-.766c0-3.658 1.536-7.15 4.233-9.622l2.74-2.511a3 3 0 014.054 0l2.74 2.511zm7.044 9.209c.534 0 .967.433.967.967v2.869a7.81 7.81 0 01-2.287 5.523l-.145.144a7.53 7.53 0 01-7.53 1.874l6.891-6.892a1 1 0 00-1.414-1.414L14.4 24.185a7.53 7.53 0 011.874-7.531l.144-.144a7.81 7.81 0 015.523-2.288h2.87z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTwoLeavesOutlined);
MemoForwardRef.displayName = "TwoLeaves";
export default withSystemIcon(MemoForwardRef, "SvgTwoLeavesOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TwoLeavesOutlined.js.map