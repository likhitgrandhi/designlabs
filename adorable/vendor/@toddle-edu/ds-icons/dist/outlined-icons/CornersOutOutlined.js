import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCornersOutOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M15.625 25A9.375 9.375 0 0125 15.625h12.5a3.125 3.125 0 100-6.25H25C16.37 9.375 9.375 16.371 9.375 25v12.5a3.125 3.125 0 106.25 0V25zM75 15.625A9.375 9.375 0 0184.375 25v12.5a3.125 3.125 0 106.25 0V25c0-8.63-6.996-15.625-15.625-15.625H62.5a3.125 3.125 0 100 6.25H75zM75 84.375A9.375 9.375 0 0084.375 75V62.5a3.125 3.125 0 116.25 0V75c0 8.63-6.996 15.625-15.625 15.625H62.5a3.125 3.125 0 110-6.25H75zM25 84.375A9.375 9.375 0 0115.625 75V62.5a3.125 3.125 0 10-6.25 0V75c0 8.63 6.996 15.625 15.625 15.625h12.5a3.125 3.125 0 100-6.25H25z" })));
});
const MemoForwardRef = React.memo(SvgCornersOutOutlined);
MemoForwardRef.displayName = "CornersOut";
export default withSystemIcon(MemoForwardRef, "SvgCornersOutOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CornersOutOutlined.js.map