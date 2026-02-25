import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPageSquareOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M31.25 31.25a3.125 3.125 0 100 6.25h37.5a3.125 3.125 0 100-6.25h-37.5zM28.125 50c0-1.726 1.4-3.125 3.125-3.125h37.5a3.125 3.125 0 110 6.25h-37.5A3.125 3.125 0 0128.125 50zM31.25 62.5a3.125 3.125 0 100 6.25h25a3.125 3.125 0 100-6.25h-25z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M25 9.375C16.37 9.375 9.375 16.371 9.375 25v50c0 8.63 6.996 15.625 15.625 15.625h50c8.63 0 15.625-6.996 15.625-15.625V25c0-8.63-6.996-15.625-15.625-15.625H25zM15.625 25A9.375 9.375 0 0125 15.625h50A9.375 9.375 0 0184.375 25v50A9.375 9.375 0 0175 84.375H25A9.375 9.375 0 0115.625 75V25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPageSquareOutlined);
MemoForwardRef.displayName = "PageSquare";
export default withSystemIcon(MemoForwardRef, "SvgPageSquareOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PageSquareOutlined.js.map