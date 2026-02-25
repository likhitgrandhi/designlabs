import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLinkSimpleHorizontalOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", null,
            React.createElement("path", { d: "M13 9a1 1 0 110 2H9a5 5 0 000 10h4a1 1 0 110 2H9A7 7 0 119 9h4zM18 10a1 1 0 011-1h4a7 7 0 110 14h-4a1 1 0 110-2h4a5 5 0 000-10h-4a1 1 0 01-1-1z" }),
            React.createElement("path", { d: "M10 16a1 1 0 011-1h10a1 1 0 110 2H11a1 1 0 01-1-1z" }))));
});
const MemoForwardRef = React.memo(SvgLinkSimpleHorizontalOutlined);
MemoForwardRef.displayName = "LinkSimpleHorizontal";
export default withSystemIcon(MemoForwardRef, "SvgLinkSimpleHorizontalOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LinkSimpleHorizontalOutlined.js.map