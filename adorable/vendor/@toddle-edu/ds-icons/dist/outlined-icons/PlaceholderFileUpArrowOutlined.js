import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPlaceholderFileUpArrowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9 30a5 5 0 01-5-5V7a5 5 0 015-5h10a1 1 0 01.707.293l8 8A1 1 0 0128 11v14a5 5 0 01-5 5H9zM9 4a3 3 0 00-3 3v18a3 3 0 003 3h6V17.414l-2.293 2.293a1 1 0 01-1.414-1.414l4-4a.997.997 0 01.7-.293H16.007c.254.002.507.1.701.293l4 4a1 1 0 01-1.414 1.414L17 17.414V28h6a3 3 0 003-3V12h-3a5 5 0 01-5-5V4H9zm11 1.414L24.586 10H23a3 3 0 01-3-3V5.414z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPlaceholderFileUpArrowOutlined);
MemoForwardRef.displayName = "PlaceholderFileUpArrow";
export default withSystemIcon(MemoForwardRef, "SvgPlaceholderFileUpArrowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PlaceholderFileUpArrowOutlined.js.map