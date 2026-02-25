import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgFilterOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 23.17c-3.937-3.938-1.149-10.67 4.42-10.67h72.41c5.569 0 8.357 6.732 4.42 10.67L62.5 51.293v32.659c0 5.299-6.18 8.194-10.251 4.801L38.624 77.401A3.125 3.125 0 0137.5 75V51.294L9.375 23.17zm4.42-4.42h72.41l-29.04 29.04A3.125 3.125 0 0056.25 50v33.953l-12.5-10.417V50c0-.829-.33-1.624-.915-2.21l-29.04-29.04z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgFilterOutlined);
MemoForwardRef.displayName = "Filter";
export default withSystemIcon(MemoForwardRef, "SvgFilterOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=FilterOutlined.js.map