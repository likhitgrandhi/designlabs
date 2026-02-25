import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgArrowBottomPaneOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M62.5 75a3.125 3.125 0 100-6.25h-6.25a3.125 3.125 0 100 6.25h6.25zM46.875 71.875c0 1.726-1.4 3.125-3.125 3.125H37.5a3.125 3.125 0 110-6.25h6.25c1.726 0 3.125 1.4 3.125 3.125zM50 18.75c1.726 0 3.125 1.4 3.125 3.125v29.956l7.165-7.166a3.125 3.125 0 114.42 4.42l-12.5 12.5a3.125 3.125 0 01-4.42 0l-12.5-12.5a3.125 3.125 0 114.42-4.42l7.165 7.166V21.875c0-1.726 1.4-3.125 3.125-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M71.875 6.25c8.63 0 15.625 6.996 15.625 15.625v56.25c0 8.63-6.996 15.625-15.625 15.625h-43.75c-8.63 0-15.625-6.996-15.625-15.625v-56.25c0-8.63 6.996-15.625 15.625-15.625h43.75zm9.375 15.625a9.375 9.375 0 00-9.375-9.375h-43.75a9.375 9.375 0 00-9.375 9.375V68.75H25A3.125 3.125 0 1125 75h-6.25v3.125a9.375 9.375 0 009.375 9.375h43.75a9.375 9.375 0 009.375-9.375V75H75a3.125 3.125 0 110-6.25h6.25V21.875z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgArrowBottomPaneOutlined);
MemoForwardRef.displayName = "ArrowBottomPane";
export default withSystemIcon(MemoForwardRef, "SvgArrowBottomPaneOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ArrowBottomPaneOutlined.js.map