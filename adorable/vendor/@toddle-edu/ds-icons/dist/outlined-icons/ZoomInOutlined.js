import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgZoomInOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 31.25a3.125 3.125 0 10-6.25 0v12.5h-12.5a3.125 3.125 0 100 6.25h12.5v12.5a3.125 3.125 0 106.25 0V50h12.5a3.125 3.125 0 100-6.25H50v-12.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M46.875 6.25C24.438 6.25 6.25 24.438 6.25 46.875S24.438 87.5 46.875 87.5a40.465 40.465 0 0026.432-9.774l15.108 15.109a3.125 3.125 0 104.42-4.42L77.726 73.307A40.465 40.465 0 0087.5 46.875C87.5 24.438 69.312 6.25 46.875 6.25zM12.5 46.875C12.5 27.89 27.89 12.5 46.875 12.5S81.25 27.89 81.25 46.875 65.86 81.25 46.875 81.25 12.5 65.86 12.5 46.875z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgZoomInOutlined);
MemoForwardRef.displayName = "ZoomIn";
export default withSystemIcon(MemoForwardRef, "SvgZoomInOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ZoomInOutlined.js.map