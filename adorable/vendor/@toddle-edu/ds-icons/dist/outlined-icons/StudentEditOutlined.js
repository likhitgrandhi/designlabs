import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgStudentEditOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M71.875 31.25c0-6.121-2.514-11.655-6.566-15.625h12.816a3.125 3.125 0 100-6.25h-62.5a3.125 3.125 0 000 6.25V25a3.125 3.125 0 006.25 0v-9.375H34.69a21.809 21.809 0 00-6.566 15.625c0 7.277 3.553 13.724 9.02 17.7C25.194 52.935 15.715 62.32 11.6 74.205c-1.54 4.45-.29 8.692 2.419 11.697 2.653 2.943 6.688 4.724 10.98 4.724h12.5a3.125 3.125 0 100-6.25H25c-2.612 0-4.929-1.095-6.337-2.658-1.353-1.5-1.873-3.396-1.156-5.469C22.17 62.785 34.96 53.125 50 53.125c12.081 0 21.875-9.794 21.875-21.875zm-37.5 0c0-8.63 6.995-15.625 15.625-15.625 8.63 0 15.625 6.995 15.625 15.625 0 8.63-6.996 15.625-15.625 15.625-8.63 0-15.625-6.996-15.625-15.625z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M48.572 77.813c0-.83.33-1.624.916-2.21l27.478-27.478c3.899-3.899 10.22-3.899 14.118 0 3.898 3.898 3.898 10.219 0 14.117L63.605 89.721a3.125 3.125 0 01-2.21.915h-9.698a3.125 3.125 0 01-3.125-3.125v-9.698zm6.25 1.294v5.279h5.28l21.118-21.12-5.278-5.278-21.12 21.12zm25.539-25.539l5.279 5.28 1.024-1.025a3.733 3.733 0 10-5.279-5.279l-1.024 1.024z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgStudentEditOutlined);
MemoForwardRef.displayName = "StudentEdit";
export default withSystemIcon(MemoForwardRef, "SvgStudentEditOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=StudentEditOutlined.js.map