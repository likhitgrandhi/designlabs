import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTableTickOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M3 8a5 5 0 015-5h16a5 5 0 015 5v9a1 1 0 11-2 0v-4H17v6h3a1 1 0 110 2h-3v1a1 1 0 11-2 0v-1H5v3a3 3 0 003 3h6a1 1 0 110 2H8a5 5 0 01-5-5V8zm12 5v6H5v-6h10zM5 11h10V5H8a3 3 0 00-3 3v3zm12 0h10V8a3 3 0 00-3-3h-7v6z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M28.69 22.724a1 1 0 00-1.38-1.448l-5.61 5.343-2.01-1.915a1 1 0 00-1.38 1.449l2.7 2.571a1 1 0 001.38 0l6.3-6z" })));
});
const MemoForwardRef = React.memo(SvgTableTickOutlined);
MemoForwardRef.displayName = "TableTick";
export default withSystemIcon(MemoForwardRef, "SvgTableTickOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TableTickOutlined.js.map