import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgAddCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 28.125c1.726 0 3.125 1.4 3.125 3.125v15.625H68.75a3.125 3.125 0 110 6.25H53.125V68.75a3.125 3.125 0 11-6.25 0V53.125H31.25a3.125 3.125 0 110-6.25h15.625V31.25c0-1.726 1.4-3.125 3.125-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50C6.25 25.837 25.837 6.25 50 6.25c24.162 0 43.75 19.587 43.75 43.75 0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50zM50 12.5c-20.71 0-37.5 16.79-37.5 37.5S29.29 87.5 50 87.5 87.5 70.71 87.5 50 70.71 12.5 50 12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgAddCircleOutlined);
MemoForwardRef.displayName = "AddCircle";
export default withSystemIcon(MemoForwardRef, "SvgAddCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=AddCircleOutlined.js.map