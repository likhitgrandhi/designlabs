import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgMathematicsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M18.75 6.25a9.375 9.375 0 00-9.375 9.375v68.75a9.375 9.375 0 009.375 9.375h12.5a9.375 9.375 0 009.375-9.375v-68.75A9.375 9.375 0 0031.25 6.25h-12.5zm-3.125 9.375c0-1.726 1.4-3.125 3.125-3.125h12.5c1.726 0 3.125 1.4 3.125 3.125v68.75c0 1.726-1.4 3.125-3.125 3.125h-12.5a3.125 3.125 0 01-3.125-3.125v-7.813H25a3.125 3.125 0 100-6.25h-9.375v-9.374H25a3.125 3.125 0 100-6.25h-9.375v-9.376H25a3.125 3.125 0 100-6.25h-9.375v-9.374H25a3.125 3.125 0 100-6.25h-9.375v-7.813zM52.5 38.75a3.125 3.125 0 00-5.625 1.875v50c0 1.726 1.4 3.125 3.125 3.125h37.5a3.125 3.125 0 002.5-5l-37.5-50zm.625 48.75V50L81.25 87.5H53.125z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgMathematicsOutlined);
MemoForwardRef.displayName = "Mathematics";
export default withSystemIcon(MemoForwardRef, "SvgMathematicsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=MathematicsOutlined.js.map