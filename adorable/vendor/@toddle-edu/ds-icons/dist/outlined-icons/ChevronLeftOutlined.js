import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgChevronLeftOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M67.835 16.54a3.125 3.125 0 010 4.42L38.795 50l29.04 29.04a3.125 3.125 0 11-4.42 4.42l-31.25-31.25a3.125 3.125 0 010-4.42l31.25-31.25a3.125 3.125 0 014.42 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgChevronLeftOutlined);
MemoForwardRef.displayName = "ChevronLeft";
export default withSystemIcon(MemoForwardRef, "SvgChevronLeftOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ChevronLeftOutlined.js.map