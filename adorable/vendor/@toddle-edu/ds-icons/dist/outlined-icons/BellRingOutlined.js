import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBellRingOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 9.375c-17.259 0-31.25 13.991-31.25 31.25v31.25h-3.125a3.125 3.125 0 100 6.25H34.69c1.456 7.114 7.779 12.5 15.31 12.5 7.531 0 13.854-5.386 15.31-12.5h19.065a3.125 3.125 0 100-6.25H81.25v-31.25c0-17.259-13.991-31.25-31.25-31.25zm0 75c-4.055 0-7.538-2.621-8.834-6.25h17.669c-1.297 3.629-4.78 6.25-8.835 6.25zm25-12.5v-31.25c0-13.807-11.193-25-25-25s-25 11.193-25 25v31.25h50z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M22.94 14.664a3.125 3.125 0 00-4.51-4.328 43.796 43.796 0 00-8.826 13.461 3.125 3.125 0 005.769 2.406 37.548 37.548 0 017.567-11.54zM81.57 10.336a3.125 3.125 0 10-4.51 4.328 37.546 37.546 0 017.567 11.539 3.125 3.125 0 005.769-2.406 43.797 43.797 0 00-8.826-13.46z" })));
});
const MemoForwardRef = React.memo(SvgBellRingOutlined);
MemoForwardRef.displayName = "BellRing";
export default withSystemIcon(MemoForwardRef, "SvgBellRingOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BellRingOutlined.js.map