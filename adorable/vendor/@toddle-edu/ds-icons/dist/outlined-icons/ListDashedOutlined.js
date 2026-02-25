import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgListDashedOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M21.875 15.625a3.125 3.125 0 110 6.25h-12.5a3.125 3.125 0 110-6.25h12.5zM40.625 15.625a3.125 3.125 0 100 6.25h50a3.125 3.125 0 100-6.25h-50zM37.5 50c0-1.726 1.4-3.125 3.125-3.125h50a3.125 3.125 0 110 6.25h-50A3.125 3.125 0 0137.5 50zM21.875 46.875a3.125 3.125 0 110 6.25h-12.5a3.125 3.125 0 110-6.25h12.5zM37.5 81.25c0-1.726 1.4-3.125 3.125-3.125h50a3.125 3.125 0 110 6.25h-50A3.125 3.125 0 0137.5 81.25zM21.875 78.125a3.125 3.125 0 110 6.25h-12.5a3.125 3.125 0 110-6.25h12.5z" })));
});
const MemoForwardRef = React.memo(SvgListDashedOutlined);
MemoForwardRef.displayName = "ListDashed";
export default withSystemIcon(MemoForwardRef, "SvgListDashedOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ListDashedOutlined.js.map