import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDeviceTabletOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M26 6H6a2 2 0 00-2 2v16a2 2 0 002 2h20a2 2 0 002-2V8a2 2 0 00-2-2zM6 4h20a4 4 0 014 4v16a4 4 0 01-4 4H6a4 4 0 01-4-4V8a4 4 0 014-4z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M11 24a1 1 0 011-1h8a1 1 0 110 2h-8a1 1 0 01-1-1z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgDeviceTabletOutlined);
MemoForwardRef.displayName = "DeviceTablet";
export default withSystemIcon(MemoForwardRef, "SvgDeviceTabletOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DeviceTabletOutlined.js.map