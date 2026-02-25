import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPageALineOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M5 8a3 3 0 012.846-2.996L8 5h16a3 3 0 013 3v16l-.004.154A3 3 0 0124 27H8a3 3 0 01-3-3V8zM3 24a5 5 0 005 5h16a5 5 0 004.993-4.743L29 24V8a5 5 0 00-5-5H8l-.257.007A5 5 0 003 8v16z" }),
        React.createElement("path", { d: "M20 21l.102.005a1 1 0 010 1.99L20 23h-8a1 1 0 110-2h8zM14.674 9.568c.555-1.065 2.097-1.065 2.652 0l.053.11 2.54 5.928.036.096a1 1 0 01-1.829.784l-.045-.092L16 11.538l-2.081 4.856a1 1 0 11-1.838-.788l2.54-5.927.053-.11z" }),
        React.createElement("path", { d: "M17.8 13.833l.102.005a1 1 0 010 1.99l-.102.005h-3.6a1 1 0 110-2h3.6z" })));
});
const MemoForwardRef = React.memo(SvgPageALineOutlined);
MemoForwardRef.displayName = "PageALine";
export default withSystemIcon(MemoForwardRef, "SvgPageALineOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PageALineOutlined.js.map