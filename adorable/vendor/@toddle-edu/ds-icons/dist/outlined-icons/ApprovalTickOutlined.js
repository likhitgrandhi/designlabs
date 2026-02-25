import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgApprovalTickOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M46.725 12.64c1.079-.092 2.171-.14 3.275-.14 20.71 0 37.5 16.79 37.5 37.5S70.71 87.5 50 87.5c-1.104 0-2.196-.048-3.275-.14a3.125 3.125 0 10-.538 6.226A44.29 44.29 0 0050 93.75c24.162 0 43.75-19.588 43.75-43.75C93.75 25.837 74.162 6.25 50 6.25c-1.284 0-2.555.055-3.813.164a3.125 3.125 0 10.538 6.227zM35.658 11.85a3.125 3.125 0 00-4.154-1.509 43.698 43.698 0 00-6.602 3.82 3.125 3.125 0 103.59 5.116 37.447 37.447 0 015.658-3.273 3.125 3.125 0 001.508-4.154zM18.514 24.139a3.125 3.125 0 00-4.353.763 43.698 43.698 0 00-3.82 6.602 3.125 3.125 0 005.663 2.646 37.447 37.447 0 013.273-5.659 3.125 3.125 0 00-.764-4.352zM9.796 43.343a3.125 3.125 0 00-3.382 2.844 44.277 44.277 0 000 7.626 3.125 3.125 0 106.227-.538 38.023 38.023 0 010-6.55 3.125 3.125 0 00-2.845-3.382zM11.85 64.342a3.125 3.125 0 00-1.509 4.154 43.693 43.693 0 003.82 6.602 3.125 3.125 0 105.116-3.59 37.447 37.447 0 01-3.273-5.657 3.125 3.125 0 00-4.154-1.51zM24.139 81.487a3.125 3.125 0 00.763 4.352 43.698 43.698 0 006.602 3.82 3.125 3.125 0 002.646-5.663 37.447 37.447 0 01-5.659-3.273 3.125 3.125 0 00-4.352.764z" }),
        React.createElement("path", { d: "M67.835 42.835a3.125 3.125 0 10-4.42-4.42L43.75 58.081l-7.165-7.166a3.125 3.125 0 10-4.42 4.42l9.375 9.375a3.125 3.125 0 004.42 0l21.875-21.875z" })));
});
const MemoForwardRef = React.memo(SvgApprovalTickOutlined);
MemoForwardRef.displayName = "ApprovalTick";
export default withSystemIcon(MemoForwardRef, "SvgApprovalTickOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ApprovalTickOutlined.js.map