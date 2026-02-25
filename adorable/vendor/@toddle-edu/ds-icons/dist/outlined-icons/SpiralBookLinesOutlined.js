import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSpiralBookLinesOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M7 17H3a1 1 0 110-2h4a1 1 0 110 2zM7 23H3a1 1 0 110-2h4a1 1 0 110 2zM7 11H3a1 1 0 110-2h4a1 1 0 010 2z" }),
        React.createElement("path", { d: "M26 8a3 3 0 00-3-3H9a3 3 0 00-3 3v16a3 3 0 003 3h14a3 3 0 003-3V8zm2 16a5 5 0 01-5 5H9a5 5 0 01-5-5V8a5 5 0 015-5h14a5 5 0 015 5v16z" }),
        React.createElement("path", { d: "M20 12a1 1 0 110 2h-8a1 1 0 110-2h8zM20 17a1 1 0 110 2h-8a1 1 0 110-2h8z" })));
});
const MemoForwardRef = React.memo(SvgSpiralBookLinesOutlined);
MemoForwardRef.displayName = "SpiralBookLines";
export default withSystemIcon(MemoForwardRef, "SvgSpiralBookLinesOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SpiralBookLinesOutlined.js.map