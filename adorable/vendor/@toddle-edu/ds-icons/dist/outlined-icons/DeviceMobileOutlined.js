import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDeviceMobileOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 81.25a4.688 4.688 0 100-9.375 4.688 4.688 0 000 9.375zM43.75 18.75a3.125 3.125 0 100 6.25h12.5a3.125 3.125 0 100-6.25h-12.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M15.625 21.875c0-8.63 6.996-15.625 15.625-15.625h37.5c8.63 0 15.625 6.996 15.625 15.625v56.25c0 8.63-6.996 15.625-15.625 15.625h-37.5c-8.63 0-15.625-6.996-15.625-15.625v-56.25zM31.25 12.5a9.375 9.375 0 00-9.375 9.375v56.25A9.375 9.375 0 0031.25 87.5h37.5a9.375 9.375 0 009.375-9.375v-56.25A9.375 9.375 0 0068.75 12.5h-37.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgDeviceMobileOutlined);
MemoForwardRef.displayName = "DeviceMobile";
export default withSystemIcon(MemoForwardRef, "SvgDeviceMobileOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DeviceMobileOutlined.js.map