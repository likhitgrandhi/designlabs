import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLeftArrowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M39.71 27.21a3.125 3.125 0 10-4.42-4.42l-25 25A3.115 3.115 0 009.375 50a3.115 3.115 0 00.93 2.224L35.29 77.21a3.125 3.125 0 104.42-4.42L20.044 53.125H87.5a3.125 3.125 0 100-6.25H20.044L39.71 27.21z" })));
});
const MemoForwardRef = React.memo(SvgLeftArrowOutlined);
MemoForwardRef.displayName = "LeftArrow";
export default withSystemIcon(MemoForwardRef, "SvgLeftArrowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LeftArrowOutlined.js.map