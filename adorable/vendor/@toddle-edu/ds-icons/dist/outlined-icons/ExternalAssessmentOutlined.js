import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgExternalAssessmentOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 25c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25H12.5v17.188h17.578a3.125 3.125 0 110 6.25H12.5V68.75h21.875a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125V25zM66.652 21.877a3.125 3.125 0 012.894 1.705l23.863 46.875a3.125 3.125 0 11-5.57 2.836l-7.085-13.918H55.572l-5.82 13.72a3.125 3.125 0 01-5.755-2.44l19.887-46.876a3.125 3.125 0 012.768-1.902zm-8.428 31.248h19.348l-10.554-20.73-8.794 20.73z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgExternalAssessmentOutlined);
MemoForwardRef.displayName = "ExternalAssessment";
export default withSystemIcon(MemoForwardRef, "SvgExternalAssessmentOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ExternalAssessmentOutlined.js.map