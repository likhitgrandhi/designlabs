import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTwoLinesOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M9.375 37.5a3.125 3.125 0 100 6.25h81.25a3.125 3.125 0 100-6.25H9.375zM9.375 56.25a3.125 3.125 0 100 6.25h37.5a3.125 3.125 0 100-6.25h-37.5z" })));
});
const MemoForwardRef = React.memo(SvgTwoLinesOutlined);
MemoForwardRef.displayName = "TwoLines";
export default withSystemIcon(MemoForwardRef, "SvgTwoLinesOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TwoLinesOutlined.js.map