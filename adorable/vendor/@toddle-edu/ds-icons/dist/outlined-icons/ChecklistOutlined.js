import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChecklistOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M92.835 24.085a3.125 3.125 0 10-4.42-4.42L68.75 39.331l-7.165-7.166a3.125 3.125 0 10-4.42 4.42l9.375 9.375a3.125 3.125 0 004.42 0l21.875-21.875zM92.835 64.71a3.125 3.125 0 10-4.42-4.42L68.75 79.956l-7.165-7.166a3.125 3.125 0 10-4.42 4.42l9.375 9.375a3.125 3.125 0 004.42 0L92.835 64.71zM6.25 34.375c0-1.726 1.4-3.125 3.125-3.125H37.5a3.125 3.125 0 110 6.25H9.375a3.125 3.125 0 01-3.125-3.125zM9.375 71.875a3.125 3.125 0 100 6.25H37.5a3.125 3.125 0 100-6.25H9.375z" })));
});
const MemoForwardRef = React.memo(SvgChecklistOutlined);
MemoForwardRef.displayName = "Checklist";
export default withSystemIcon(MemoForwardRef, "SvgChecklistOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChecklistOutlined.js.map