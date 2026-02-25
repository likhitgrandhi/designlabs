import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPostThreeOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M56.25 31.25c0-1.726 1.4-3.125 3.125-3.125h9.375a3.125 3.125 0 110 6.25h-9.375a3.125 3.125 0 01-3.125-3.125zM31.25 65.625a3.125 3.125 0 100 6.25h37.5a3.125 3.125 0 100-6.25h-37.5zM56.25 50c0-1.726 1.4-3.125 3.125-3.125h9.375a3.125 3.125 0 110 6.25h-9.375A3.125 3.125 0 0156.25 50z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M31.25 28.125a6.25 6.25 0 00-6.25 6.25v12.5a6.25 6.25 0 006.25 6.25h12.5a6.25 6.25 0 006.25-6.25v-12.5a6.25 6.25 0 00-6.25-6.25h-12.5zm0 6.25h12.5v12.5h-12.5v-12.5z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 25c0-8.63 6.996-15.625 15.625-15.625h50c8.63 0 15.625 6.996 15.625 15.625v50c0 8.63-6.996 15.625-15.625 15.625H25c-8.63 0-15.625-6.996-15.625-15.625V25zM25 15.625A9.375 9.375 0 0015.625 25v50A9.375 9.375 0 0025 84.375h50A9.375 9.375 0 0084.375 75V25A9.375 9.375 0 0075 15.625H25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPostThreeOutlined);
MemoForwardRef.displayName = "PostThree";
export default withSystemIcon(MemoForwardRef, "SvgPostThreeOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PostThreeOutlined.js.map