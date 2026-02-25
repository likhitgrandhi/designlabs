import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgArrowSplitOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", { fillRule: "evenodd", clipRule: "evenodd" },
            React.createElement("path", { d: "M30 9a1 1 0 00-1-1H16.83a5.2 5.2 0 00-5.2 5.2 1.8 1.8 0 01-1.8 1.8H3a1 1 0 100 2h6.83a3.8 3.8 0 003.8-3.8 3.2 3.2 0 013.2-3.2H29a1 1 0 001-1z" }),
            React.createElement("path", { d: "M24.293 4.293a1 1 0 000 1.414L27.586 9l-3.293 3.293a1 1 0 001.414 1.414l4-4a1 1 0 000-1.414l-4-4a1 1 0 00-1.414 0zM24.293 27.707a1 1 0 010-1.414L27.586 23l-3.293-3.293a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" }),
            React.createElement("path", { d: "M13.478 17.735a5.42 5.42 0 01-1.85 1.014l.002.051a5.2 5.2 0 005.2 5.2H29a1 1 0 100-2H16.83a3.2 3.2 0 01-3.2-3.2c0-.37-.053-.727-.152-1.065zM10 17.008A1.81 1.81 0 009.83 17H3a1 1 0 110-2h6.83c.994 0 1.9.382 2.577 1.008A3.416 3.416 0 0110 17v.008z" }))));
});
const MemoForwardRef = React.memo(SvgArrowSplitOutlined);
MemoForwardRef.displayName = "ArrowSplit";
export default withSystemIcon(MemoForwardRef, "SvgArrowSplitOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ArrowSplitOutlined.js.map