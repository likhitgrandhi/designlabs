import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSectionOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 15.625a9.375 9.375 0 019.375-9.375h68.75a9.375 9.375 0 019.375 9.375v6.25a9.375 9.375 0 01-9.375 9.375h-68.75a9.375 9.375 0 01-9.375-9.375v-6.25zm9.375-3.125a3.125 3.125 0 00-3.125 3.125v6.25c0 1.726 1.4 3.125 3.125 3.125h68.75c1.726 0 3.125-1.4 3.125-3.125v-6.25c0-1.726-1.4-3.125-3.125-3.125h-68.75zM6.25 46.875a9.375 9.375 0 019.375-9.375h68.75a9.375 9.375 0 019.375 9.375v6.25a9.375 9.375 0 01-9.375 9.375h-68.75a9.375 9.375 0 01-9.375-9.375v-6.25zm9.375-3.125a3.125 3.125 0 00-3.125 3.125v6.25c0 1.726 1.4 3.125 3.125 3.125h68.75c1.726 0 3.125-1.4 3.125-3.125v-6.25c0-1.726-1.4-3.125-3.125-3.125h-68.75zM15.625 68.75a9.375 9.375 0 00-9.375 9.375v6.25a9.375 9.375 0 009.375 9.375h68.75a9.375 9.375 0 009.375-9.375v-6.25a9.375 9.375 0 00-9.375-9.375h-68.75zM12.5 78.125c0-1.726 1.4-3.125 3.125-3.125h68.75c1.726 0 3.125 1.4 3.125 3.125v6.25c0 1.726-1.4 3.125-3.125 3.125h-68.75a3.125 3.125 0 01-3.125-3.125v-6.25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSectionOutlined);
MemoForwardRef.displayName = "Section";
export default withSystemIcon(MemoForwardRef, "SvgSectionOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SectionOutlined.js.map