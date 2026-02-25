import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgRootCrossOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50.87 17.736a3.125 3.125 0 012.957-2.111H87.5a3.125 3.125 0 110 6.25H56.059L35.354 82.263a3.125 3.125 0 01-5.902.03L19.134 53.124H12.5a3.125 3.125 0 110-6.25h8.843c1.325 0 2.505.834 2.947 2.083l8.062 22.791L50.87 17.737z" }),
        React.createElement("path", { d: "M86.585 41.54a3.125 3.125 0 010 4.42l-10.29 10.29 10.29 10.29a3.125 3.125 0 11-4.42 4.42l-10.29-10.29-10.29 10.29a3.125 3.125 0 11-4.42-4.42l10.29-10.29-10.29-10.29a3.125 3.125 0 114.42-4.42l10.29 10.29 10.29-10.29a3.125 3.125 0 014.42 0z" })));
});
const MemoForwardRef = React.memo(SvgRootCrossOutlined);
MemoForwardRef.displayName = "RootCross";
export default withSystemIcon(MemoForwardRef, "SvgRootCrossOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=RootCrossOutlined.js.map