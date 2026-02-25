import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLinkBreakOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M58.46 20.96c5.683-5.684 14.897-5.684 20.58 0 5.684 5.683 5.684 14.897 0 20.58l-6.25 6.25a3.125 3.125 0 104.42 4.42l6.25-6.25c8.124-8.124 8.124-21.296 0-29.42-8.124-8.124-21.296-8.124-29.42 0l-6.25 6.25a3.125 3.125 0 104.42 4.42l6.25-6.25zM27.209 52.21a3.125 3.125 0 10-4.42-4.42l-6.25 6.25c-8.124 8.124-8.124 21.296 0 29.42 8.124 8.124 21.296 8.124 29.42 0l6.25-6.25a3.125 3.125 0 10-4.42-4.42l-6.25 6.25c-5.683 5.683-14.897 5.683-20.58 0-5.684-5.683-5.684-14.897 0-20.58l6.25-6.25zM12.5 34.375c0-1.726 1.4-3.125 3.125-3.125H25a3.125 3.125 0 110 6.25h-9.375a3.125 3.125 0 01-3.125-3.125zM84.375 62.5H75a3.125 3.125 0 100 6.25h9.375a3.125 3.125 0 100-6.25zM34.375 12.5c1.726 0 3.125 1.4 3.125 3.125V25a3.125 3.125 0 11-6.25 0v-9.375c0-1.726 1.4-3.125 3.125-3.125zM68.75 75a3.125 3.125 0 10-6.25 0v9.375a3.125 3.125 0 106.25 0V75z" })));
});
const MemoForwardRef = React.memo(SvgLinkBreakOutlined);
MemoForwardRef.displayName = "LinkBreak";
export default withSystemIcon(MemoForwardRef, "SvgLinkBreakOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LinkBreakOutlined.js.map