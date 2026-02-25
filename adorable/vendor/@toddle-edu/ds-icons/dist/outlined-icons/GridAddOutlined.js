import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgGridAddOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M13 6a1 1 0 00-1-1H6a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 001-1V6zm2 6a3 3 0 01-3 3H6a3 3 0 01-3-3V6a3 3 0 013-3h6a3 3 0 013 3v6zM13 20a1 1 0 00-1-1H6a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 001-1v-6zm2 6a3 3 0 01-3 3H6a3 3 0 01-3-3v-6a3 3 0 013-3h6a3 3 0 013 3v6zM27 6a1 1 0 00-1-1h-6a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 001-1V6zm2 6a3 3 0 01-3 3h-6a3 3 0 01-3-3V6a3 3 0 013-3h6a3 3 0 013 3v6zM24 19v8a1 1 0 11-2 0v-8a1 1 0 112 0z" }),
        React.createElement("path", { d: "M27 22l.102.005a1 1 0 010 1.99L27 24h-8a1 1 0 110-2h8z" })));
});
const MemoForwardRef = React.memo(SvgGridAddOutlined);
MemoForwardRef.displayName = "GridAdd";
export default withSystemIcon(MemoForwardRef, "SvgGridAddOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=GridAddOutlined.js.map