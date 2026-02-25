import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgExpandArrowsTwoOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M18.75 59.375a3.125 3.125 0 10-6.25 0v25c0 1.726 1.4 3.125 3.125 3.125h25a3.125 3.125 0 100-6.25H23.169l19.666-19.665a3.125 3.125 0 10-4.42-4.42L18.75 76.831V59.375zM81.25 40.625a3.125 3.125 0 106.25 0v-25c0-1.726-1.4-3.125-3.125-3.125h-25a3.125 3.125 0 100 6.25h17.456L57.165 38.415a3.125 3.125 0 104.42 4.42L81.25 23.169v17.456z" })));
});
const MemoForwardRef = React.memo(SvgExpandArrowsTwoOutlined);
MemoForwardRef.displayName = "ExpandArrowsTwo";
export default withSystemIcon(MemoForwardRef, "SvgExpandArrowsTwoOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ExpandArrowsTwoOutlined.js.map