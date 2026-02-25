import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgFourLinesOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M6.25 21.875c0-1.726 1.4-3.125 3.125-3.125h81.25a3.125 3.125 0 110 6.25H9.375a3.125 3.125 0 01-3.125-3.125zM9.375 37.5a3.125 3.125 0 100 6.25h81.25a3.125 3.125 0 100-6.25H9.375zM9.375 56.25a3.125 3.125 0 100 6.25h81.25a3.125 3.125 0 100-6.25H9.375zM9.375 75a3.125 3.125 0 100 6.25h37.5a3.125 3.125 0 100-6.25h-37.5z" })));
});
const MemoForwardRef = React.memo(SvgFourLinesOutlined);
MemoForwardRef.displayName = "FourLines";
export default withSystemIcon(MemoForwardRef, "SvgFourLinesOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=FourLinesOutlined.js.map