import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgArrowReversibleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M71.15 19.875a3.125 3.125 0 10-4.8 4L77.702 37.5H15.625a3.125 3.125 0 100 6.25h68.75a3.125 3.125 0 002.4-5.126l-15.624-18.75zM28.85 80.126a3.125 3.125 0 004.8-4L22.298 62.5h62.078a3.125 3.125 0 100-6.25h-68.75a3.125 3.125 0 00-2.4 5.125l15.624 18.75z" })));
});
const MemoForwardRef = React.memo(SvgArrowReversibleOutlined);
MemoForwardRef.displayName = "ArrowReversible";
export default withSystemIcon(MemoForwardRef, "SvgArrowReversibleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ArrowReversibleOutlined.js.map