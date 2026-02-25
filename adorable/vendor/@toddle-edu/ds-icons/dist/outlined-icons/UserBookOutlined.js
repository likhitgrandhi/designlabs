import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUserBookOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M27 8a3 3 0 00-2.846-2.996L24 5H8a3 3 0 00-3 3v16l.004.154A3 3 0 008 27h16a3 3 0 003-3V8zm2 16a5 5 0 01-5 5H8a5 5 0 01-4.993-4.743L3 24V8a5 5 0 015-5h16l.257.007A5 5 0 0129 8v16z" }),
        React.createElement("path", { d: "M16 15a5.999 5.999 0 015.266 3.122c.555 1.014.324 2.06-.294 2.783C20.385 21.592 19.46 22 18.5 22h-5c-.96 0-1.885-.408-2.472-1.095-.618-.724-.849-1.77-.294-2.783A5.999 5.999 0 0116 15zm0 2a4 4 0 00-3.512 2.083.43.43 0 00-.064.27.5.5 0 00.126.253c.178.21.53.394.95.394h5c.42 0 .771-.184.95-.394a.5.5 0 00.126-.253.43.43 0 00-.064-.27A4 4 0 0016 17z" }),
        React.createElement("path", { d: "M17.5 13.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0zm2 0a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0z" })));
});
const MemoForwardRef = React.memo(SvgUserBookOutlined);
MemoForwardRef.displayName = "UserBook";
export default withSystemIcon(MemoForwardRef, "SvgUserBookOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UserBookOutlined.js.map