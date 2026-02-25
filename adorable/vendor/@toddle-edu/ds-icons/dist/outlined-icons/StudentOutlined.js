import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgStudentOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M15.625 9.375a3.125 3.125 0 100 6.25V25a3.125 3.125 0 106.25 0v-9.375H34.69a21.809 21.809 0 00-6.566 15.625c0 7.277 3.553 13.724 9.02 17.7C25.194 52.935 15.715 62.32 11.6 74.205c-1.54 4.45-.29 8.692 2.419 11.698 2.653 2.943 6.688 4.723 10.98 4.723h50c4.292 0 8.327-1.78 10.98-4.723 2.709-3.006 3.96-7.247 2.418-11.698-4.115-11.885-13.593-21.27-25.543-25.253 5.466-3.977 9.02-10.424 9.02-17.701a21.81 21.81 0 00-6.566-15.625h12.816a3.125 3.125 0 100-6.25h-62.5zM50 15.625c-8.63 0-15.625 6.995-15.625 15.625 0 8.63 6.995 15.625 15.625 15.625 8.63 0 15.625-6.996 15.625-15.625 0-8.63-6.996-15.625-15.625-15.625zM17.507 76.249C22.17 62.785 34.96 53.125 50 53.125c15.04 0 27.83 9.66 32.492 23.124.718 2.072.197 3.968-1.155 5.468-1.409 1.563-3.726 2.658-6.337 2.658H25c-2.612 0-4.929-1.095-6.337-2.658-1.353-1.5-1.873-3.396-1.156-5.468z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgStudentOutlined);
MemoForwardRef.displayName = "Student";
export default withSystemIcon(MemoForwardRef, "SvgStudentOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=StudentOutlined.js.map