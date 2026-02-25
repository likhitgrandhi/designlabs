import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPostTwoOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M75 25c0 1.726-1.4 3.125-3.125 3.125h-43.75a3.125 3.125 0 110-6.25h43.75c1.726 0 3.125 1.4 3.125 3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M31.25 34.375a9.375 9.375 0 00-9.375 9.375v25a9.375 9.375 0 009.375 9.375h37.5a9.375 9.375 0 009.375-9.375v-25a9.375 9.375 0 00-9.375-9.375h-37.5zm-3.125 9.375c0-1.726 1.4-3.125 3.125-3.125h37.5c1.726 0 3.125 1.4 3.125 3.125v25c0 1.726-1.4 3.125-3.125 3.125h-37.5a3.125 3.125 0 01-3.125-3.125v-25z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 25c0-8.63 6.996-15.625 15.625-15.625h50c8.63 0 15.625 6.996 15.625 15.625v50c0 8.63-6.996 15.625-15.625 15.625H25c-8.63 0-15.625-6.996-15.625-15.625V25zM25 15.625A9.375 9.375 0 0015.625 25v50A9.375 9.375 0 0025 84.375h50A9.375 9.375 0 0084.375 75V25A9.375 9.375 0 0075 15.625H25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPostTwoOutlined);
MemoForwardRef.displayName = "PostTwo";
export default withSystemIcon(MemoForwardRef, "SvgPostTwoOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PostTwoOutlined.js.map