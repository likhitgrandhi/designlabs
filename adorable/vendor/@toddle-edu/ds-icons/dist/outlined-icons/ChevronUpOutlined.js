import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChevronUpOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M47.79 32.165a3.125 3.125 0 014.42 0l31.25 31.25a3.125 3.125 0 11-4.42 4.42L50 38.795l-29.04 29.04a3.125 3.125 0 11-4.42-4.42l31.25-31.25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgChevronUpOutlined);
MemoForwardRef.displayName = "ChevronUp";
export default withSystemIcon(MemoForwardRef, "SvgChevronUpOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChevronUpOutlined.js.map