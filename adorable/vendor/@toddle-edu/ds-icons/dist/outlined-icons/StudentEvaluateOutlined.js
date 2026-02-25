import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgStudentEvaluateOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M71.876 31.25a21.81 21.81 0 00-6.566-15.625h12.816a3.125 3.125 0 000-6.25h-62.5a3.125 3.125 0 100 6.25V25a3.125 3.125 0 106.25 0v-9.375H34.69a21.81 21.81 0 00-6.566 15.625c0 7.277 3.554 13.724 9.02 17.7-11.95 3.984-21.428 13.369-25.543 25.254-1.541 4.45-.29 8.692 2.418 11.698 2.653 2.943 6.688 4.723 10.98 4.723h25a3.125 3.125 0 100-6.25H25c-2.611 0-4.928-1.095-6.337-2.658-1.352-1.5-1.873-3.396-1.155-5.468C22.169 62.785 34.96 53.125 50 53.125c12.081 0 21.876-9.794 21.876-21.875zm-37.5 0c0-8.63 6.995-15.625 15.625-15.625 8.629 0 15.625 6.996 15.625 15.625 0 8.63-6.996 15.625-15.626 15.625-8.629 0-15.624-6.996-15.624-15.625z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M92.835 54.04a3.125 3.125 0 010 4.42L70.96 80.335a3.125 3.125 0 01-4.42 0l-9.374-9.375a3.125 3.125 0 114.42-4.42l7.165 7.166L88.416 54.04a3.125 3.125 0 014.42 0z" })));
});
const MemoForwardRef = React.memo(SvgStudentEvaluateOutlined);
MemoForwardRef.displayName = "StudentEvaluate";
export default withSystemIcon(MemoForwardRef, "SvgStudentEvaluateOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=StudentEvaluateOutlined.js.map