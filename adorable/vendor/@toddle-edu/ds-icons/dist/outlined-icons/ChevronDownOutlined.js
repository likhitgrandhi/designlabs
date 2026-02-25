import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChevronDownOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M16.54 32.165a3.125 3.125 0 014.42 0L50 61.205l29.04-29.04a3.125 3.125 0 114.42 4.42l-31.25 31.25a3.125 3.125 0 01-4.42 0l-31.25-31.25a3.125 3.125 0 010-4.42z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgChevronDownOutlined);
MemoForwardRef.displayName = "ChevronDown";
export default withSystemIcon(MemoForwardRef, "SvgChevronDownOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChevronDownOutlined.js.map