import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTeacherResourceOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M62.5 6.25a9.375 9.375 0 00-9.375 9.375v68.75A9.375 9.375 0 0062.5 93.75h18.75a9.375 9.375 0 009.375-9.375v-68.75A9.375 9.375 0 0081.25 6.25H62.5zm-3.125 9.375c0-1.726 1.4-3.125 3.125-3.125h18.75c1.726 0 3.125 1.4 3.125 3.125v12.5h-12.5a3.125 3.125 0 100 6.25h12.5v12.5h-12.5a3.125 3.125 0 100 6.25h12.5v12.5h-12.5a3.125 3.125 0 100 6.25h12.5v12.5c0 1.726-1.4 3.125-3.125 3.125H62.5a3.125 3.125 0 01-3.125-3.125v-68.75zM12.5 27.589v56.786c0 5.179 4.2 9.375 9.377 9.375h12.496c5.177 0 9.377-4.196 9.377-9.375V27.589c0-2.487-.988-4.871-2.746-6.63L30.334 10.29a3.125 3.125 0 00-4.419 0l-10.67 10.67a9.375 9.375 0 00-2.745 6.629zM34.373 87.5c1.727 0 3.127-1.4 3.127-3.125V81.25H18.75v3.125c0 1.725 1.4 3.125 3.127 3.125h12.496zM18.75 75H37.5V28.125H18.75V75zm14.33-53.125h-9.91l4.955-4.956 4.956 4.956z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTeacherResourceOutlined);
MemoForwardRef.displayName = "TeacherResource";
export default withSystemIcon(MemoForwardRef, "SvgTeacherResourceOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TeacherResourceOutlined.js.map