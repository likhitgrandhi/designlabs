import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDownloadOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 9.375c1.726 0 3.125 1.4 3.125 3.125v54.956L72.79 47.79a3.125 3.125 0 114.42 4.42l-25 25a4.19 4.19 0 01-.076.073 3.114 3.114 0 01-2.184.842 3.114 3.114 0 01-2.16-.915l-25-25a3.125 3.125 0 114.42-4.42l19.665 19.666V12.5c0-1.726 1.4-3.125 3.125-3.125zM12.5 87.5a3.125 3.125 0 100 6.25h75a3.125 3.125 0 100-6.25h-75z" })));
});
const MemoForwardRef = React.memo(SvgDownloadOutlined);
MemoForwardRef.displayName = "Download";
export default withSystemIcon(MemoForwardRef, "SvgDownloadOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DownloadOutlined.js.map