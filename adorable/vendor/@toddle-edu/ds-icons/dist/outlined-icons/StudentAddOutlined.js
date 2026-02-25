import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgStudentAddOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M28.125 31.25a21.81 21.81 0 016.566-15.625H21.875V25a3.125 3.125 0 11-6.25 0v-9.375a3.125 3.125 0 110-6.25h62.5a3.125 3.125 0 110 6.25H65.309a21.81 21.81 0 016.566 15.625c0 12.081-9.794 21.875-21.875 21.875h-.014c-15.034.006-27.819 9.665-32.478 23.124-.718 2.072-.198 3.968 1.155 5.468 1.409 1.563 3.725 2.658 6.337 2.658h25a3.125 3.125 0 110 6.25H25c-4.292 0-8.327-1.78-10.98-4.723-2.709-3.006-3.96-7.247-2.418-11.698 4.114-11.885 13.592-21.27 25.543-25.253-5.467-3.977-9.02-10.424-9.02-17.701zm6.25 0c0-8.628 6.993-15.623 15.621-15.625h.008c8.628.002 15.621 6.997 15.621 15.625s-6.993 15.622-15.62 15.625h-.018c-8.624-.007-15.612-7-15.612-15.625z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M78.125 59.375a3.125 3.125 0 10-6.25 0v12.5h-12.5a3.125 3.125 0 100 6.25h12.5v12.5a3.125 3.125 0 106.25 0v-12.5h12.5a3.125 3.125 0 100-6.25h-12.5v-12.5z" })));
});
const MemoForwardRef = React.memo(SvgStudentAddOutlined);
MemoForwardRef.displayName = "StudentAdd";
export default withSystemIcon(MemoForwardRef, "SvgStudentAddOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=StudentAddOutlined.js.map