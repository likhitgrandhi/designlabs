import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUnitPlanOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M25 6.25c-8.63 0-15.625 6.996-15.625 15.625v31.25c0 8.63 6.996 15.625 15.625 15.625h50c8.63 0 15.625-6.996 15.625-15.625v-31.25c0-8.63-6.996-15.625-15.625-15.625H25zm-9.375 15.625A9.375 9.375 0 0125 12.5h50a9.375 9.375 0 019.375 9.375v31.25A9.375 9.375 0 0175 62.5H25a9.375 9.375 0 01-9.375-9.375v-31.25z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M15.625 81.25a3.125 3.125 0 100 6.25h50a3.125 3.125 0 100-6.25h-50z" })));
});
const MemoForwardRef = React.memo(SvgUnitPlanOutlined);
MemoForwardRef.displayName = "UnitPlan";
export default withSystemIcon(MemoForwardRef, "SvgUnitPlanOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UnitPlanOutlined.js.map