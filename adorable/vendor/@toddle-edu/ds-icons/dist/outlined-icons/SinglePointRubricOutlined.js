import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSinglePointRubricOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 18.75a9.375 9.375 0 019.375-9.375h62.5a9.375 9.375 0 019.375 9.375v62.5a9.375 9.375 0 01-9.375 9.375h-62.5a9.375 9.375 0 01-9.375-9.375v-62.5zm6.25 40.625h68.75v-18.75h-68.75v18.75zm0 6.25V81.25c0 1.726 1.4 3.125 3.125 3.125h62.5c1.726 0 3.125-1.4 3.125-3.125V65.625h-68.75zm68.75-46.875v15.625h-68.75V18.75c0-1.726 1.4-3.125 3.125-3.125h62.5c1.726 0 3.125 1.4 3.125 3.125z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSinglePointRubricOutlined);
MemoForwardRef.displayName = "SinglePointRubric";
export default withSystemIcon(MemoForwardRef, "SvgSinglePointRubricOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SinglePointRubricOutlined.js.map