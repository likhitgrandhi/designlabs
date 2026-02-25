import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgArrowMergeOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", { fillRule: "evenodd", clipRule: "evenodd" },
            React.createElement("path", { d: "M30 16a1 1 0 01-1 1H11a9 9 0 01-9-9V6a1 1 0 112 0v2a7 7 0 007 7h18a1 1 0 011 1z" }),
            React.createElement("path", { d: "M20.293 24.707a1 1 0 010-1.414L27.586 16l-7.293-7.293a1 1 0 011.414-1.414l8 8a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0zM13 15a1 1 0 110 2h-2.11a7.017 7.017 0 01-3.134-.74l-.702-.351A8.965 8.965 0 0111 15h2zm-7.874 2.181A8.98 8.98 0 002 24v2a1 1 0 102 0v-2a6.993 6.993 0 013.12-5.827 9.112 9.112 0 01-.259-.124l-1.735-.868z" }))));
});
const MemoForwardRef = React.memo(SvgArrowMergeOutlined);
MemoForwardRef.displayName = "ArrowMerge";
export default withSystemIcon(MemoForwardRef, "SvgArrowMergeOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ArrowMergeOutlined.js.map