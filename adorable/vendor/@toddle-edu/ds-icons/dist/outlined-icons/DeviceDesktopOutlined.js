import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDeviceDesktopOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 101 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6.524 25c0-8.63 6.996-15.625 15.625-15.625h56.25c8.63 0 15.625 6.996 15.625 15.625v31.25c0 8.63-6.996 15.625-15.625 15.625h-25v12.5h21.875a3.125 3.125 0 110 6.25h-50a3.125 3.125 0 110-6.25H47.15v-12.5h-25c-8.63 0-15.625-6.996-15.625-15.625V25zm71.875 40.625a9.375 9.375 0 009.375-9.375V25a9.375 9.375 0 00-9.375-9.375h-56.25A9.375 9.375 0 0012.774 25v31.25a9.375 9.375 0 009.375 9.375h56.25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgDeviceDesktopOutlined);
MemoForwardRef.displayName = "DeviceDesktop";
export default withSystemIcon(MemoForwardRef, "SvgDeviceDesktopOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DeviceDesktopOutlined.js.map