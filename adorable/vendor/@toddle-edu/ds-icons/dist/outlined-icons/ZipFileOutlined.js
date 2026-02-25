import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgZipFileOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M37.5 28.125c0-1.726-1.398-3.125-3.124-3.125h-6.25a3.125 3.125 0 100 6.25h3.125v6.25h-3.125a3.125 3.125 0 100 6.25h3.125V50h-3.125a3.125 3.125 0 100 6.25h3.125v6.25h-3.125a3.125 3.125 0 100 6.25h3.125v3.125c0 1.726 1.399 3.125 3.125 3.125h6.25a3.125 3.125 0 100-6.25H37.5V62.5h3.125a3.125 3.125 0 100-6.25H37.5V50h3.125a3.125 3.125 0 100-6.25H37.5V37.5h3.125a3.125 3.125 0 100-6.25H37.5v-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M24.04 9.615c-7.966 0-14.424 6.458-14.424 14.423v51.924c0 7.965 6.458 14.423 14.423 14.423h51.923c7.966 0 14.423-6.458 14.423-14.424V24.038c0-7.965-6.457-14.423-14.423-14.423H24.04zm-8.655 14.423a8.654 8.654 0 018.654-8.653h51.923a8.654 8.654 0 018.654 8.653v51.924a8.654 8.654 0 01-8.654 8.653H24.04a8.654 8.654 0 01-8.654-8.653V24.038z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgZipFileOutlined);
MemoForwardRef.displayName = "ZipFile";
export default withSystemIcon(MemoForwardRef, "SvgZipFileOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ZipFileOutlined.js.map