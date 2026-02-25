import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgInternalAssessmentOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M66.046 24.707a3.125 3.125 0 00-5.662.197L40.498 71.78a3.125 3.125 0 005.753 2.44l5.821-13.72h25.182l7.085 13.918a3.125 3.125 0 105.57-2.836L66.046 24.707zm8.026 29.543H54.723l8.795-20.73 10.554 20.73zM12.125 23a3.125 3.125 0 100 6.25h6.25v40.625h-6.25a3.125 3.125 0 100 6.25h18.75a3.125 3.125 0 100-6.25h-6.25V29.25h6.25a3.125 3.125 0 100-6.25h-18.75z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgInternalAssessmentOutlined);
MemoForwardRef.displayName = "InternalAssessment";
export default withSystemIcon(MemoForwardRef, "SvgInternalAssessmentOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=InternalAssessmentOutlined.js.map