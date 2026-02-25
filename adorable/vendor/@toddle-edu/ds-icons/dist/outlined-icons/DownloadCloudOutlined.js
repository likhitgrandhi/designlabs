import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDownloadCloudOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 12.5c-13.807 0-25 11.193-25 25 0 1.726-1.4 3.125-3.125 3.125a9.375 9.375 0 100 18.75 3.125 3.125 0 110 6.25C13.245 65.625 6.25 58.629 6.25 50c0-7.604 5.432-13.94 12.627-15.338C20.311 18.733 33.697 6.25 50 6.25c16.302 0 29.69 12.483 31.123 28.412C88.318 36.06 93.75 42.396 93.75 50c0 8.63-6.996 15.625-15.625 15.625a3.125 3.125 0 110-6.25 9.375 9.375 0 100-18.75A3.125 3.125 0 0175 37.5c0-13.807-11.193-25-25-25z" }),
        React.createElement("path", { d: "M53.125 83.08l10.29-10.29a3.125 3.125 0 114.42 4.42L52.207 92.838A3.115 3.115 0 0150 93.75a3.115 3.115 0 01-2.213-.918L32.165 77.21a3.125 3.125 0 114.42-4.42l10.29 10.29V46.876a3.125 3.125 0 116.25 0v36.206z" })));
});
const MemoForwardRef = React.memo(SvgDownloadCloudOutlined);
MemoForwardRef.displayName = "DownloadCloud";
export default withSystemIcon(MemoForwardRef, "SvgDownloadCloudOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DownloadCloudOutlined.js.map