import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgWarningTriangleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M54.688 70.313a4.688 4.688 0 10-9.376 0 4.688 4.688 0 009.376 0zM50 34.375a3.125 3.125 0 00-3.125 3.125v18.75a3.125 3.125 0 106.25 0V37.5c0-1.726-1.4-3.125-3.125-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M16.714 90.625c-7.094 0-11.618-7.574-8.255-13.82l33.287-61.817c3.54-6.574 12.969-6.574 16.508 0L91.54 76.805c3.364 6.246-1.16 13.82-8.254 13.82H16.714zm-2.752-10.857c-1.12 2.082.387 4.607 2.752 4.607h66.572c2.365 0 3.873-2.525 2.751-4.607L52.751 17.951c-1.18-2.19-4.323-2.19-5.503 0L13.962 79.768z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgWarningTriangleOutlined);
MemoForwardRef.displayName = "WarningTriangle";
export default withSystemIcon(MemoForwardRef, "SvgWarningTriangleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=WarningTriangleOutlined.js.map