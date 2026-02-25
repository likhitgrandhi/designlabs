import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCodeOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M27.4 32.374a3.125 3.125 0 01-.4 4.402L11.132 50l15.87 13.224a3.125 3.125 0 01-4.002 4.802L4.25 52.4a3.125 3.125 0 010-4.802L23 31.974a3.125 3.125 0 014.402.4zM72.6 32.374a3.125 3.125 0 014.4-.4L95.75 47.6a3.125 3.125 0 010 4.802L77 68.026a3.125 3.125 0 01-4-4.802L88.868 50l-15.87-13.224a3.125 3.125 0 01-.4-4.402zM63.568 12.688a3.125 3.125 0 011.869 4.005l-25 68.75a3.125 3.125 0 01-5.874-2.136l25-68.75a3.125 3.125 0 014.005-1.869z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCodeOutlined);
MemoForwardRef.displayName = "Code";
export default withSystemIcon(MemoForwardRef, "SvgCodeOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CodeOutlined.js.map