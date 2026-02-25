import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPageSearchOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M6 25V7a3 3 0 013-3h14a3 3 0 013 3v10a1 1 0 102 0V7a5 5 0 00-5-5H9a5 5 0 00-5 5v18a5 5 0 005 5h8.24a1 1 0 100-2H9a3 3 0 01-3-3z" }),
        React.createElement("path", { d: "M17 15a1 1 0 110 2h-6a1 1 0 110-2h6zM14 21a1 1 0 110 2h-3a1 1 0 110-2h3zM21 9a1 1 0 110 2H11a1 1 0 110-2h10zM24.74 22.722a3 3 0 10-6 0 3 3 0 006 0zm2 0a5 5 0 11-10 0 5 5 0 0110 0z" }),
        React.createElement("path", { d: "M24.474 25.455a1 1 0 011.414 0l2 2a1 1 0 11-1.414 1.414l-2-2a1 1 0 010-1.414z" })));
});
const MemoForwardRef = React.memo(SvgPageSearchOutlined);
MemoForwardRef.displayName = "PageSearch";
export default withSystemIcon(MemoForwardRef, "SvgPageSearchOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PageSearchOutlined.js.map