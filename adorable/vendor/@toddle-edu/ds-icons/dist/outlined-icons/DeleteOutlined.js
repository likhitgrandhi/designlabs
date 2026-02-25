import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDeleteOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M43.75 37.5a3.125 3.125 0 10-6.25 0v31.25a3.125 3.125 0 106.25 0V37.5zM59.375 34.375c1.726 0 3.125 1.4 3.125 3.125v31.25a3.125 3.125 0 11-6.25 0V37.5c0-1.726 1.4-3.125 3.125-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M37.5 6.25a9.375 9.375 0 00-9.375 9.375v3.125H9.375a3.125 3.125 0 100 6.25h3.396l4.958 54.54c.732 8.048 7.48 14.21 15.561 14.21h33.42c8.081 0 14.829-6.162 15.56-14.21L87.23 25h3.396a3.125 3.125 0 100-6.25h-18.75v-3.125A9.375 9.375 0 0062.5 6.25h-25zm28.125 12.5v-3.125c0-1.726-1.4-3.125-3.125-3.125h-25a3.125 3.125 0 00-3.125 3.125v3.125h31.25zM19.047 25l4.907 53.974A9.375 9.375 0 0033.29 87.5h33.42a9.375 9.375 0 009.336-8.526L80.953 25H19.047z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgDeleteOutlined);
MemoForwardRef.displayName = "Delete";
export default withSystemIcon(MemoForwardRef, "SvgDeleteOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DeleteOutlined.js.map