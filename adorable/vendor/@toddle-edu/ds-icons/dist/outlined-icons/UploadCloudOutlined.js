import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUploadCloudOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 12.5c-13.807 0-25 11.193-25 25 0 1.726-1.4 3.125-3.125 3.125a9.375 9.375 0 100 18.75 3.125 3.125 0 110 6.25C13.245 65.625 6.25 58.629 6.25 50c0-7.604 5.432-13.94 12.627-15.338C20.311 18.733 33.697 6.25 50 6.25c16.302 0 29.69 12.483 31.123 28.412C88.318 36.06 93.75 42.396 93.75 50c0 8.63-6.996 15.625-15.625 15.625a3.125 3.125 0 110-6.25 9.375 9.375 0 100-18.75A3.125 3.125 0 0175 37.5c0-13.807-11.193-25-25-25z" }),
        React.createElement("path", { d: "M46.875 54.42v36.205a3.125 3.125 0 106.25 0V54.419l10.29 10.29a3.125 3.125 0 104.42-4.419L52.207 44.662A3.115 3.115 0 0050 43.75c-.864 0-1.647.351-2.213.918L32.165 60.29a3.125 3.125 0 104.42 4.42l10.29-10.29z" })));
});
const MemoForwardRef = React.memo(SvgUploadCloudOutlined);
MemoForwardRef.displayName = "UploadCloud";
export default withSystemIcon(MemoForwardRef, "SvgUploadCloudOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UploadCloudOutlined.js.map