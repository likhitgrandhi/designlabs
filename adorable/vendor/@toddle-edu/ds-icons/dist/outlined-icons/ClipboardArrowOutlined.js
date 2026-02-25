import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgClipboardArrowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9 6a3 3 0 00-3 3v16a3 3 0 003 3h2a1 1 0 110 2H9a5 5 0 01-5-5V9a5 5 0 015-5h1a1 1 0 110 2H9zm12-1a1 1 0 011-1h1a5 5 0 015 5v16a5 5 0 01-5 5h-2a1 1 0 110-2h2a3 3 0 003-3V9a3 3 0 00-3-3h-1a1 1 0 01-1-1z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M9 5a3 3 0 013-3h8a3 3 0 110 6h-8a3 3 0 01-3-3zm3-1a1 1 0 100 2h8a1 1 0 100-2h-8z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M12.293 19.293a1 1 0 001.414 1.414L15 19.414V29a1 1 0 102 0v-9.586l1.293 1.293a1 1 0 001.414-1.414l-3-3a.997.997 0 00-.705-.294l-.002.001h-.003a.996.996 0 00-.704.293l-3 3z" })));
});
const MemoForwardRef = React.memo(SvgClipboardArrowOutlined);
MemoForwardRef.displayName = "ClipboardArrow";
export default withSystemIcon(MemoForwardRef, "SvgClipboardArrowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ClipboardArrowOutlined.js.map