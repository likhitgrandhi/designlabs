import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgStarLibraryOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M25 9H11a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V11a2 2 0 00-2-2zM11 7a4 4 0 00-4 4v14a4 4 0 004 4h14a4 4 0 004-4V11a4 4 0 00-4-4H11z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M3 8a5 5 0 015-5h12a1 1 0 110 2H8a3 3 0 00-3 3v12a1 1 0 11-2 0V8zM18 13a1 1 0 01.825.435l1.21 1.765 2.052.605a1 1 0 01.51 1.569l-1.305 1.696.059 2.139a1 1 0 01-1.335.97L18 21.46l-2.016.717a1 1 0 01-1.335-.97l.06-2.138-1.306-1.696a1 1 0 01.51-1.57l2.053-.604 1.21-1.765A1 1 0 0118 13zm0 2.769l-.586.855a1 1 0 01-.542.394l-.994.293.632.82a1 1 0 01.207.638l-.028 1.036.976-.347a1 1 0 01.67 0l.976.347-.028-1.036a1 1 0 01.207-.637l.632-.821-.994-.293a1 1 0 01-.542-.394L18 15.769z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgStarLibraryOutlined);
MemoForwardRef.displayName = "StarLibrary";
export default withSystemIcon(MemoForwardRef, "SvgStarLibraryOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=StarLibraryOutlined.js.map