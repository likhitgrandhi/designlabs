import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCameraOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M71.875 40.625c0-1.726 1.4-3.125 3.125-3.125h3.125a3.125 3.125 0 110 6.25H75a3.125 3.125 0 01-3.125-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M50 34.375c-10.355 0-18.75 8.395-18.75 18.75s8.395 18.75 18.75 18.75 18.75-8.395 18.75-18.75-8.395-18.75-18.75-18.75zm-12.5 18.75c0-6.904 5.596-12.5 12.5-12.5s12.5 5.596 12.5 12.5-5.596 12.5-12.5 12.5-12.5-5.596-12.5-12.5z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M29.852 14.557a9.375 9.375 0 018.386-5.182h23.524a9.375 9.375 0 018.385 5.182l2.796 5.59a3.125 3.125 0 002.795 1.728h2.387c8.63 0 15.625 6.996 15.625 15.625V75c0 8.63-6.996 15.625-15.625 15.625h-56.25C13.245 90.625 6.25 83.629 6.25 75V37.5c0-8.63 6.996-15.625 15.625-15.625h2.387a3.125 3.125 0 002.795-1.727l2.796-5.59zm8.386 1.068a3.125 3.125 0 00-2.795 1.727l-2.795 5.59a9.375 9.375 0 01-8.386 5.183h-2.387A9.375 9.375 0 0012.5 37.5V75a9.375 9.375 0 009.375 9.375h56.25A9.375 9.375 0 0087.5 75V37.5a9.375 9.375 0 00-9.375-9.375h-2.387a9.375 9.375 0 01-8.385-5.182l-2.796-5.59a3.125 3.125 0 00-2.795-1.728H38.238z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCameraOutlined);
MemoForwardRef.displayName = "Camera";
export default withSystemIcon(MemoForwardRef, "SvgCameraOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CameraOutlined.js.map