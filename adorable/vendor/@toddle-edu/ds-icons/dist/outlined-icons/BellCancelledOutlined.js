import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBellCancelledOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M21.12 28.665a31.156 31.156 0 00-2.37 11.96v31.25h-3.125a3.125 3.125 0 100 6.25H34.69c1.456 7.114 7.779 12.5 15.31 12.5 7.531 0 13.854-5.386 15.31-12.5h5.27l8.436 8.436a3.125 3.125 0 004.42-4.42L14.71 13.415a3.125 3.125 0 10-4.42 4.42l10.83 10.83zm4.893 4.892A25.007 25.007 0 0025 40.625v31.25h39.33L26.014 33.557zM75 62.121V40.625c0-13.807-11.193-25-25-25a24.897 24.897 0 00-15.84 5.657l-4.436-4.437A31.127 31.127 0 0150 9.375c17.259 0 31.25 13.991 31.25 31.25v27.746L75 62.12zM41.166 78.125c1.296 3.629 4.779 6.25 8.834 6.25s7.538-2.621 8.834-6.25H41.165z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgBellCancelledOutlined);
MemoForwardRef.displayName = "BellCancelled";
export default withSystemIcon(MemoForwardRef, "SvgBellCancelledOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BellCancelledOutlined.js.map