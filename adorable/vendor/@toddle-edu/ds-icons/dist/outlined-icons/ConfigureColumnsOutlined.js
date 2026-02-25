import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgConfigureColumnsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M18.75 90.625h62.5a9.375 9.375 0 009.375-9.375v-62.5a9.375 9.375 0 00-9.375-9.375h-62.5a9.375 9.375 0 00-9.375 9.375v62.5a9.375 9.375 0 009.375 9.375zm21.875-6.25v-68.75h18.75v68.75h-18.75zm-6.25 0H18.75a3.125 3.125 0 01-3.125-3.125v-62.5c0-1.726 1.4-3.125 3.125-3.125h15.625v68.75zm31.25-68.75v68.75H81.25c1.726 0 3.125-1.4 3.125-3.125v-62.5c0-1.726-1.4-3.125-3.125-3.125H65.625z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgConfigureColumnsOutlined);
MemoForwardRef.displayName = "ConfigureColumns";
export default withSystemIcon(MemoForwardRef, "SvgConfigureColumnsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ConfigureColumnsOutlined.js.map