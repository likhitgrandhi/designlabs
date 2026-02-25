import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgAddOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M53.125 12.5a3.125 3.125 0 10-6.25 0v34.375H12.5a3.125 3.125 0 100 6.25h34.375V87.5a3.125 3.125 0 106.25 0V53.125H87.5a3.125 3.125 0 100-6.25H53.125V12.5z" })));
});
const MemoForwardRef = React.memo(SvgAddOutlined);
MemoForwardRef.displayName = "Add";
export default withSystemIcon(MemoForwardRef, "SvgAddOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=AddOutlined.js.map