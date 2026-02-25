import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgStudentPendingOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M71.875 31.25a21.81 21.81 0 00-6.566-15.625h12.816a3.125 3.125 0 100-6.25h-62.5a3.125 3.125 0 100 6.25V25a3.125 3.125 0 106.25 0v-9.375H34.69a21.809 21.809 0 00-6.566 15.625c0 7.277 3.553 13.724 9.02 17.7C25.194 52.935 15.715 62.32 11.6 74.205c-1.54 4.45-.29 8.692 2.419 11.698 2.653 2.943 6.688 4.723 10.98 4.723h25a3.125 3.125 0 100-6.25H25c-2.612 0-4.929-1.095-6.337-2.658-1.353-1.5-1.873-3.396-1.156-5.468C22.17 62.785 34.96 53.125 50 53.125c12.081 0 21.875-9.794 21.875-21.875zm-37.5 0c0-8.63 6.995-15.625 15.625-15.625 8.63 0 15.625 6.995 15.625 15.625 0 8.63-6.996 15.625-15.625 15.625-8.63 0-15.625-6.996-15.625-15.625z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M78.125 70.313a3.125 3.125 0 10-6.25 0v6.16c0 .814.317 1.595.884 2.179l3.125 3.214a3.125 3.125 0 104.481-4.357l-2.24-2.305v-4.891z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M56.25 75c0-10.355 8.394-18.75 18.75-18.75 10.355 0 18.75 8.395 18.75 18.75S85.355 93.75 75 93.75c-10.356 0-18.75-8.395-18.75-18.75zM75 62.5c-6.904 0-12.5 5.596-12.5 12.5S68.096 87.5 75 87.5c6.903 0 12.5-5.596 12.5-12.5S81.903 62.5 75 62.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgStudentPendingOutlined);
MemoForwardRef.displayName = "StudentPending";
export default withSystemIcon(MemoForwardRef, "SvgStudentPendingOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=StudentPendingOutlined.js.map