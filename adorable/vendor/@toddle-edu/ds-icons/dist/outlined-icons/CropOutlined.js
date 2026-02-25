import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCropOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M31.25 9.375a3.125 3.125 0 10-6.25 0V25H9.375a3.125 3.125 0 100 6.25H25v34.375A9.375 9.375 0 0034.375 75H68.75v15.625a3.125 3.125 0 106.25 0V75h15.625a3.125 3.125 0 100-6.25H75V34.375A9.375 9.375 0 0065.625 25H31.25V9.375zm0 21.875v34.375c0 1.726 1.4 3.125 3.125 3.125H68.75V34.375c0-1.726-1.4-3.125-3.125-3.125H31.25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCropOutlined);
MemoForwardRef.displayName = "Crop";
export default withSystemIcon(MemoForwardRef, "SvgCropOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CropOutlined.js.map