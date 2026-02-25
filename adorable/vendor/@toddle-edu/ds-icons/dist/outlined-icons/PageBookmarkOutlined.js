import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPageBookmarkOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M6 7a3 3 0 013-3h14a3 3 0 013 3v18a3 3 0 01-3 3H9a3 3 0 01-3-3V7zM4 25a5 5 0 005 5h14a5 5 0 005-5V7a5 5 0 00-5-5H9a5 5 0 00-5 5v18z" }),
        React.createElement("path", { d: "M16 10.13l1.217-1.533.075-.085a1 1 0 011.491.085L20 10.129V4h-4v6.13zm6 1.675c0 1.341-1.692 1.93-2.526.88L18 10.826l-1.474 1.859c-.834 1.05-2.526.461-2.526-.88V3.833C14 2.821 14.82 2 15.833 2h4.334C21.179 2 22 2.82 22 3.833v7.972zM21 17a1 1 0 110 2H11a1 1 0 110-2h10zM21 22a1 1 0 110 2H11a1 1 0 110-2h10z" })));
});
const MemoForwardRef = React.memo(SvgPageBookmarkOutlined);
MemoForwardRef.displayName = "PageBookmark";
export default withSystemIcon(MemoForwardRef, "SvgPageBookmarkOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PageBookmarkOutlined.js.map