import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgZoomResetOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M62.494 43.75h-9.369a3.125 3.125 0 110-6.25h2.019c-4.91-4.338-12.412-4.16-17.108.536-4.881 4.882-4.881 12.796 0 17.678 4.882 4.881 12.796 4.881 17.678 0a3.125 3.125 0 014.42 4.42c-7.323 7.322-19.195 7.322-26.517 0-7.323-7.323-7.323-19.195 0-26.517 7.074-7.075 18.396-7.314 25.758-.718V31.25a3.125 3.125 0 116.25 0v9.399a3.115 3.115 0 01-1.04 2.304 3.114 3.114 0 01-2.09.797z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 46.875C6.25 24.438 24.438 6.25 46.875 6.25S87.5 24.438 87.5 46.875a40.465 40.465 0 01-9.774 26.432l15.109 15.108a3.125 3.125 0 11-4.42 4.42L73.307 77.726A40.465 40.465 0 0146.875 87.5C24.438 87.5 6.25 69.312 6.25 46.875zM46.875 12.5C27.89 12.5 12.5 27.89 12.5 46.875S27.89 81.25 46.875 81.25 81.25 65.86 81.25 46.875 65.86 12.5 46.875 12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgZoomResetOutlined);
MemoForwardRef.displayName = "ZoomReset";
export default withSystemIcon(MemoForwardRef, "SvgZoomResetOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ZoomResetOutlined.js.map