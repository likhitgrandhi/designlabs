import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgResourceOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M37.5 46.875c0-1.726 1.4-3.125 3.125-3.125h18.75a3.125 3.125 0 110 6.25h-18.75a3.125 3.125 0 01-3.125-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M87.5 33.842A9.379 9.379 0 0093.75 25v-6.25a9.375 9.375 0 00-9.375-9.375h-68.75A9.375 9.375 0 006.25 18.75V25a9.379 9.379 0 006.25 8.842V75c0 8.63 6.996 15.625 15.625 15.625h43.75c8.63 0 15.625-6.996 15.625-15.625V33.842zM12.5 25c0 1.726 1.4 3.125 3.125 3.125h68.75c1.726 0 3.125-1.4 3.125-3.125v-6.25c0-1.726-1.4-3.125-3.125-3.125h-68.75A3.125 3.125 0 0012.5 18.75V25zm68.75 9.375h-62.5V75a9.375 9.375 0 009.375 9.375h43.75A9.375 9.375 0 0081.25 75V34.375z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgResourceOutlined);
MemoForwardRef.displayName = "Resource";
export default withSystemIcon(MemoForwardRef, "SvgResourceOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ResourceOutlined.js.map