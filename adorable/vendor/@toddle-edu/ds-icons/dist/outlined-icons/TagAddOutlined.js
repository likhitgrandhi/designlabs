import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTagAddOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M81.25 12.5a3.125 3.125 0 10-6.25 0v6.25h-6.25a3.125 3.125 0 100 6.25H75v6.25a3.125 3.125 0 106.25 0V25h6.25a3.125 3.125 0 100-6.25h-6.25V12.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M31.25 31.25a9.375 9.375 0 100 18.75 9.375 9.375 0 100-18.75zm-3.125 9.375a3.125 3.125 0 116.25 0 3.125 3.125 0 01-6.25 0z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 25a9.375 9.375 0 019.375-9.375h25.536c2.487 0 4.871.988 6.63 2.746l34.374 34.375a9.375 9.375 0 010 13.258L56.63 91.54a9.375 9.375 0 01-13.258 0L8.996 57.165a9.375 9.375 0 01-2.746-6.629V25zm9.375-3.125A3.125 3.125 0 0012.5 25v25.536c0 .829.33 1.624.915 2.21L47.79 87.12a3.125 3.125 0 004.42 0l25.536-25.536a3.125 3.125 0 000-4.42L43.37 22.79a3.125 3.125 0 00-2.21-.915H15.625z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTagAddOutlined);
MemoForwardRef.displayName = "TagAdd";
export default withSystemIcon(MemoForwardRef, "SvgTagAddOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TagAddOutlined.js.map