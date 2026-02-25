import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTeacherTagOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M46.875 9.375C34.794 9.375 25 19.169 25 31.25c0 7.277 3.553 13.724 9.02 17.7C22.07 52.935 12.59 62.32 8.477 74.205c-1.541 4.45-.29 8.692 2.418 11.698 2.653 2.943 6.688 4.723 10.98 4.723h25a3.125 3.125 0 100-6.25h-25c-2.612 0-4.928-1.095-6.337-2.658-1.353-1.5-1.873-3.396-1.155-5.468 4.66-13.464 17.452-23.124 32.492-23.124h.005c12.079-.003 21.87-9.795 21.87-21.875 0-12.081-9.794-21.875-21.875-21.875zM31.25 31.25c0-8.63 6.996-15.625 15.625-15.625 8.63 0 15.625 6.995 15.625 15.625 0 8.63-6.996 15.625-15.625 15.625-8.63 0-15.625-6.996-15.625-15.625z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M71.875 56.25c-8.63 0-15.625 6.996-15.625 15.625 0 8.63 6.996 15.625 15.625 15.625a3.125 3.125 0 110 6.25C59.794 93.75 50 83.956 50 71.875S59.794 50 71.875 50 93.75 59.794 93.75 71.875c0 6.904-5.596 12.5-12.5 12.5h-3.125A3.125 3.125 0 0175 81.25v-.533a9.36 9.36 0 01-3.125.533 9.375 9.375 0 010-18.75 9.34 9.34 0 014.042.914 3.125 3.125 0 015.333 2.211v12.5a6.25 6.25 0 006.25-6.248v-.002c0-8.63-6.996-15.625-15.625-15.625zM75 71.875a3.125 3.125 0 10-6.25 0 3.125 3.125 0 006.25 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTeacherTagOutlined);
MemoForwardRef.displayName = "TeacherTag";
export default withSystemIcon(MemoForwardRef, "SvgTeacherTagOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TeacherTagOutlined.js.map