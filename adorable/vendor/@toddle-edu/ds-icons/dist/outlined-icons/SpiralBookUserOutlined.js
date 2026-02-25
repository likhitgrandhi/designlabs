import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSpiralBookUserOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M7 17H3a1 1 0 110-2h4a1 1 0 110 2zM7 23H3a1 1 0 110-2h4a1 1 0 110 2zM7 11H3a1 1 0 110-2h4a1 1 0 010 2z" }),
        React.createElement("path", { d: "M27 8a3 3 0 00-3-3H9a3 3 0 00-3 3v16l.004.154A3 3 0 009 27h15a3 3 0 003-3V8zm2 16a5 5 0 01-5 5H9a5 5 0 01-4.993-4.743L4 24V8a5 5 0 015-5h15a5 5 0 015 5v16z" }),
        React.createElement("path", { d: "M17 15.04a5.76 5.76 0 015.056 2.997c.533.973.31 1.977-.283 2.672-.563.66-1.45 1.05-2.372 1.05h-4.8c-.923 0-1.81-.39-2.373-1.05-.594-.695-.815-1.699-.282-2.672A5.759 5.759 0 0117 15.04zm0 1.92a3.839 3.839 0 00-3.37 2 .413.413 0 00-.063.26c.008.063.04.147.12.242.172.2.51.378.914.378h4.8c.403 0 .74-.177.912-.378a.478.478 0 00.12-.242.413.413 0 00-.062-.26 3.84 3.84 0 00-3.37-2z" }),
        React.createElement("path", { d: "M18.44 13.6a1.44 1.44 0 10-2.88 0 1.44 1.44 0 002.88 0zm1.92 0a3.36 3.36 0 11-6.72 0 3.36 3.36 0 016.72 0z" })));
});
const MemoForwardRef = React.memo(SvgSpiralBookUserOutlined);
MemoForwardRef.displayName = "SpiralBookUser";
export default withSystemIcon(MemoForwardRef, "SvgSpiralBookUserOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SpiralBookUserOutlined.js.map