import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPostAddOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M25 15.625A9.375 9.375 0 0015.625 25v50A9.375 9.375 0 0025 84.375h25a3.125 3.125 0 110 6.25H25c-8.63 0-15.625-6.996-15.625-15.625V25c0-8.63 6.996-15.625 15.625-15.625h50c8.63 0 15.625 6.996 15.625 15.625v25a3.125 3.125 0 11-6.25 0V25A9.375 9.375 0 0075 15.625H25z" }),
        React.createElement("path", { d: "M75 25c0 1.726-1.4 3.125-3.125 3.125h-43.75a3.125 3.125 0 110-6.25h43.75c1.726 0 3.125 1.4 3.125 3.125zM78.125 59.375a3.125 3.125 0 10-6.25 0v12.5h-12.5a3.125 3.125 0 100 6.25h12.5v12.5a3.125 3.125 0 106.25 0v-12.5h12.5a3.125 3.125 0 100-6.25h-12.5v-12.5zM28.125 43.75c0-1.726 1.4-3.125 3.125-3.125h37.5c1.726 0 3.125 1.4 3.125 3.125v3.125a3.125 3.125 0 106.25 0V43.75a9.375 9.375 0 00-9.375-9.375h-37.5a9.375 9.375 0 00-9.375 9.375v25a9.375 9.375 0 009.375 9.375h15.625a3.125 3.125 0 100-6.25H31.25a3.125 3.125 0 01-3.125-3.125v-25z" })));
});
const MemoForwardRef = React.memo(SvgPostAddOutlined);
MemoForwardRef.displayName = "PostAdd";
export default withSystemIcon(MemoForwardRef, "SvgPostAddOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PostAddOutlined.js.map