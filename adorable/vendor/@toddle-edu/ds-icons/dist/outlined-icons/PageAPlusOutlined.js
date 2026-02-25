import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPageAPlusOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M27 7a3 3 0 00-2.846-2.996L24 4H8a3 3 0 00-3 3v18a3 3 0 003 3h16a3 3 0 003-3V7zm2 18a5 5 0 01-5 5H8a5 5 0 01-5-5V7a5 5 0 015-5h16l.257.007A5 5 0 0129 7v18z" }),
        React.createElement("path", { d: "M11.658 12.758c.544-1.105 2.14-1.105 2.684 0l.05.114 2.537 6.34.033.097a1 1 0 01-1.848.739l-.043-.094L13 14.774l-2.071 5.18a1 1 0 01-1.858-.742l2.536-6.34.051-.114z" }),
        React.createElement("path", { d: "M14.8 17.333l.102.005a1 1 0 010 1.99l-.102.005h-3.6a1 1 0 010-2h3.6zM22 15a1 1 0 110 2h-4a1 1 0 110-2h4z" }),
        React.createElement("path", { d: "M21 18a1 1 0 11-2 0v-4a1 1 0 112 0v4z" })));
});
const MemoForwardRef = React.memo(SvgPageAPlusOutlined);
MemoForwardRef.displayName = "PageAPlus";
export default withSystemIcon(MemoForwardRef, "SvgPageAPlusOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PageAPlusOutlined.js.map