import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPrintOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M34.375 65.625c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125zM37.5 75a3.125 3.125 0 100 6.25h25a3.125 3.125 0 100-6.25h-25z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M18.75 15.625a9.375 9.375 0 019.375-9.375h43.75a9.375 9.375 0 019.375 9.375V31.25h3.125a9.375 9.375 0 019.375 9.375v18.75a9.375 9.375 0 01-9.375 9.375H81.25v15.625a9.375 9.375 0 01-9.375 9.375h-43.75a9.375 9.375 0 01-9.375-9.375V68.75h-3.125a9.375 9.375 0 01-9.375-9.375v-18.75a9.375 9.375 0 019.375-9.375h3.125V15.625zm0 46.875v-3.125A9.375 9.375 0 0128.125 50h43.75a9.375 9.375 0 019.375 9.375V62.5h3.125c1.726 0 3.125-1.4 3.125-3.125v-18.75c0-1.726-1.4-3.125-3.125-3.125h-68.75a3.125 3.125 0 00-3.125 3.125v18.75c0 1.726 1.4 3.125 3.125 3.125h3.125zM75 15.625V31.25H25V15.625c0-1.726 1.4-3.125 3.125-3.125h43.75c1.726 0 3.125 1.4 3.125 3.125zm-50 68.75c0 1.726 1.4 3.125 3.125 3.125h43.75c1.726 0 3.125-1.4 3.125-3.125v-25c0-1.726-1.4-3.125-3.125-3.125h-43.75A3.125 3.125 0 0025 59.375v25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPrintOutlined);
MemoForwardRef.displayName = "Print";
export default withSystemIcon(MemoForwardRef, "SvgPrintOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PrintOutlined.js.map