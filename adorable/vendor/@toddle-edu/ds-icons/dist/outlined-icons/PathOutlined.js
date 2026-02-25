import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPathOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M23 8a3 3 0 013 3v1a3 3 0 01-3 3H9a5 5 0 00-5 5v1a5 5 0 005 5h13a1 1 0 100-2H9a3 3 0 01-3-3v-1a3 3 0 013-3h14a5 5 0 005-5v-1a5 5 0 00-5-5H10.5a1 1 0 000 2H23z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M7 5a2 2 0 100 4 2 2 0 000-4zM3 7a4 4 0 118 0 4 4 0 01-8 0zM25 23a2 2 0 100 4 2 2 0 000-4zm-4 2a4 4 0 118 0 4 4 0 01-8 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPathOutlined);
MemoForwardRef.displayName = "Path";
export default withSystemIcon(MemoForwardRef, "SvgPathOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PathOutlined.js.map