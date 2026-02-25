import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgZoomOutOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M28.125 46.875c0-1.726 1.4-3.125 3.125-3.125H62.5a3.125 3.125 0 110 6.25H31.25a3.125 3.125 0 01-3.125-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 46.875C6.25 24.438 24.438 6.25 46.875 6.25S87.5 24.438 87.5 46.875a40.465 40.465 0 01-9.774 26.432l15.109 15.108a3.125 3.125 0 11-4.42 4.42L73.307 77.726A40.465 40.465 0 0146.875 87.5C24.438 87.5 6.25 69.312 6.25 46.875zM46.875 12.5C27.89 12.5 12.5 27.89 12.5 46.875S27.89 81.25 46.875 81.25 81.25 65.86 81.25 46.875 65.86 12.5 46.875 12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgZoomOutOutlined);
MemoForwardRef.displayName = "ZoomOut";
export default withSystemIcon(MemoForwardRef, "SvgZoomOutOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ZoomOutOutlined.js.map