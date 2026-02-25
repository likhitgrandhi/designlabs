import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgAssessmentOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M37.5 43.75a3.125 3.125 0 100 6.25h25a3.125 3.125 0 100-6.25h-25zM34.375 62.5c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M71.341 12.5h.534c8.63 0 15.625 6.996 15.625 15.625v50c0 8.63-6.996 15.625-15.625 15.625h-43.75c-8.63 0-15.625-6.996-15.625-15.625v-50c0-8.63 6.996-15.625 15.625-15.625h.534A9.379 9.379 0 0137.5 6.25h25a9.379 9.379 0 018.841 6.25zM28.66 18.75h-.534a9.375 9.375 0 00-9.375 9.375v50a9.375 9.375 0 009.375 9.375h43.75a9.375 9.375 0 009.375-9.375v-50a9.375 9.375 0 00-9.375-9.375h-.534A9.379 9.379 0 0162.5 25h-25a9.379 9.379 0 01-8.841-6.25zm5.716-3.125c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgAssessmentOutlined);
MemoForwardRef.displayName = "Assessment";
export default withSystemIcon(MemoForwardRef, "SvgAssessmentOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=AssessmentOutlined.js.map