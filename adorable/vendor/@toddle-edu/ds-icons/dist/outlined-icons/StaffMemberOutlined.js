import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgStaffMemberOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M62.86 48.95c5.467-3.976 9.02-10.423 9.02-17.7 0-12.081-9.794-21.875-21.875-21.875S28.13 19.169 28.13 31.25c0 7.277 3.553 13.724 9.02 17.701-11.95 3.983-21.428 13.368-25.543 25.253-1.541 4.45-.29 8.692 2.418 11.698 2.653 2.943 6.688 4.723 10.98 4.723h50c4.292 0 8.327-1.78 10.98-4.723 2.709-3.006 3.96-7.247 2.418-11.698C84.29 62.319 74.811 52.934 62.86 48.95zm-28.48-17.7c0-8.63 6.995-15.625 15.625-15.625 8.63 0 15.625 6.996 15.625 15.625 0 8.63-6.996 15.625-15.625 15.625-8.63 0-15.625-6.996-15.625-15.625zm15.625 21.875c-.56 0-1.118.013-1.672.04L44.14 67.841l5.865 5.865 5.865-5.865-4.193-14.676a34.86 34.86 0 00-1.672-.04zm32.492 23.124c-3.756-10.85-12.793-19.23-24.032-22.075l3.92 13.717a3.125 3.125 0 01-.795 3.069l-9.375 9.375a3.125 3.125 0 01-4.42 0L38.42 70.96a3.125 3.125 0 01-.795-3.069l3.92-13.717c-11.239 2.845-20.276 11.225-24.032 22.075-.718 2.072-.197 3.968 1.155 5.468 1.409 1.563 3.726 2.658 6.337 2.658h50c2.612 0 4.929-1.095 6.337-2.658 1.353-1.5 1.873-3.396 1.155-5.468z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgStaffMemberOutlined);
MemoForwardRef.displayName = "StaffMember";
export default withSystemIcon(MemoForwardRef, "SvgStaffMemberOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=StaffMemberOutlined.js.map