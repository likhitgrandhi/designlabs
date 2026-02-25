import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSwitchArrowsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M75.915 11.585a3.125 3.125 0 114.42-4.42l12.5 12.5a3.125 3.125 0 010 4.42l-12.5 12.5a3.125 3.125 0 11-4.42-4.42L83.081 25H28.125C19.495 25 12.5 31.996 12.5 40.625v6.25a3.125 3.125 0 11-6.25 0v-6.25c0-12.081 9.794-21.875 21.875-21.875h54.956l-7.166-7.165zM16.92 75l7.165-7.165a3.125 3.125 0 10-4.42-4.42l-12.5 12.5a3.125 3.125 0 000 4.42l12.5 12.5a3.125 3.125 0 104.42-4.42l-7.166-7.165h54.956c12.081 0 21.875-9.794 21.875-21.875v-6.25a3.125 3.125 0 10-6.25 0v6.25C87.5 68.005 80.504 75 71.875 75H16.919z" })));
});
const MemoForwardRef = React.memo(SvgSwitchArrowsOutlined);
MemoForwardRef.displayName = "SwitchArrows";
export default withSystemIcon(MemoForwardRef, "SvgSwitchArrowsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SwitchArrowsOutlined.js.map