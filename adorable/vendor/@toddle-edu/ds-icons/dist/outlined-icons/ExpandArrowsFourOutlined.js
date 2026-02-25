import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgExpandArrowsFourOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M36.585 32.165a3.125 3.125 0 11-4.42 4.42L18.75 23.169v10.313a3.125 3.125 0 11-6.25 0V15.625c0-1.726 1.4-3.125 3.125-3.125h17.857a3.125 3.125 0 110 6.25H23.17l13.416 13.415zM36.585 67.835a3.125 3.125 0 10-4.42-4.42L18.75 76.831V66.518a3.125 3.125 0 10-6.25 0v17.857c0 1.726 1.4 3.125 3.125 3.125h17.857a3.125 3.125 0 100-6.25H23.17l13.416-13.415zM63.415 63.415a3.125 3.125 0 000 4.42L76.831 81.25H66.518a3.125 3.125 0 100 6.25h17.857c1.726 0 3.125-1.4 3.125-3.125V66.518a3.125 3.125 0 10-6.25 0V76.83L67.835 63.415a3.125 3.125 0 00-4.42 0zM63.415 32.165a3.125 3.125 0 104.42 4.42L81.25 23.169v10.313a3.125 3.125 0 106.25 0V15.625c0-1.726-1.4-3.125-3.125-3.125H66.518a3.125 3.125 0 100 6.25H76.83L63.415 32.165z" })));
});
const MemoForwardRef = React.memo(SvgExpandArrowsFourOutlined);
MemoForwardRef.displayName = "ExpandArrowsFour";
export default withSystemIcon(MemoForwardRef, "SvgExpandArrowsFourOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ExpandArrowsFourOutlined.js.map