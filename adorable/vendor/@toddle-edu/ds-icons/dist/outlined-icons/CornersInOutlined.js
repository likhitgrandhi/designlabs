import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCornersInOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M34.375 25A9.375 9.375 0 0125 34.375H12.5a3.125 3.125 0 100 6.25H25c8.63 0 15.625-6.996 15.625-15.625V12.5a3.125 3.125 0 10-6.25 0V25zM75 34.375A9.375 9.375 0 0165.625 25V12.5a3.125 3.125 0 10-6.25 0V25c0 8.63 6.996 15.625 15.625 15.625h12.5a3.125 3.125 0 100-6.25H75zM75 65.625A9.375 9.375 0 0065.625 75v12.5a3.125 3.125 0 11-6.25 0V75c0-8.63 6.996-15.625 15.625-15.625h12.5a3.125 3.125 0 110 6.25H75zM25 65.625A9.375 9.375 0 0134.375 75v12.5a3.125 3.125 0 106.25 0V75c0-8.63-6.996-15.625-15.625-15.625H12.5a3.125 3.125 0 100 6.25H25z" })));
});
const MemoForwardRef = React.memo(SvgCornersInOutlined);
MemoForwardRef.displayName = "CornersIn";
export default withSystemIcon(MemoForwardRef, "SvgCornersInOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CornersInOutlined.js.map