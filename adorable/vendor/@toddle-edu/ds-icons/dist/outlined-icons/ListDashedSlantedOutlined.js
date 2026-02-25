import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgListDashedSlantedOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M21.875 15.625a3.125 3.125 0 110 6.25h-12.5a3.125 3.125 0 110-6.25h12.5zM34.375 15.625a3.125 3.125 0 100 6.25h31.25a3.125 3.125 0 100-6.25h-31.25zM43.75 50c0-1.726 1.4-3.125 3.125-3.125h31.25a3.125 3.125 0 110 6.25h-31.25A3.125 3.125 0 0143.75 50zM34.375 46.875a3.125 3.125 0 110 6.25h-12.5a3.125 3.125 0 110-6.25h12.5zM56.25 81.25c0-1.726 1.4-3.125 3.125-3.125h31.25a3.125 3.125 0 110 6.25h-31.25a3.125 3.125 0 01-3.125-3.125zM46.875 78.125a3.125 3.125 0 110 6.25h-12.5a3.125 3.125 0 110-6.25h12.5z" })));
});
const MemoForwardRef = React.memo(SvgListDashedSlantedOutlined);
MemoForwardRef.displayName = "ListDashedSlanted";
export default withSystemIcon(MemoForwardRef, "SvgListDashedSlantedOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ListDashedSlantedOutlined.js.map