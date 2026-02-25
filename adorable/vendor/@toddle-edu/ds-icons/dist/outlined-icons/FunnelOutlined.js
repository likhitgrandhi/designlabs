import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgFunnelOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M25.45 30c2.337 0 3.776-2.555 2.565-4.555L20 12.221V3a1 1 0 00-1-1h-6a1 1 0 00-1 1v9.22L3.985 25.446C2.774 27.445 4.213 30 6.551 30h18.898zm-18.9-2a1 1 0 01-.855-1.519l8.16-13.462A1 1 0 0014 12.5V4h4v8.5a1 1 0 00.145.519l8.16 13.462A1 1 0 0125.449 28H6.551z" }),
        React.createElement("path", { d: "M23 18.728a1 1 0 110 2H9a1 1 0 110-2h14z" }),
        React.createElement("path", { d: "M22 2a1 1 0 110 2H10a1 1 0 010-2h12z" })));
});
const MemoForwardRef = React.memo(SvgFunnelOutlined);
MemoForwardRef.displayName = "Funnel";
export default withSystemIcon(MemoForwardRef, "SvgFunnelOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=FunnelOutlined.js.map