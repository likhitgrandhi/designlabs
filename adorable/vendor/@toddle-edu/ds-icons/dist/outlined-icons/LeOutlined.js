import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLeOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M18.75 68.25c0 3.188 1.5 4.688 4.688 4.688h18.75c3.312 0 3.812-2.376 3.812-3.5 0-1.126-.5-3.5-3.813-3.5H26.626V32.562c0-3.75-2.625-4.437-3.938-4.437-1.312 0-3.937.688-3.937 4.438V68.25zM75.671 53.438c3.313 0 3.75-2.313 3.75-3.313s-.437-3.313-3.75-3.313H58.546v-11.25h18.125c3.375 0 3.875-2.374 3.875-3.437 0-1.063-.5-3.438-3.875-3.438H55.36c-3.188 0-4.688 1.5-4.688 4.688V68.25c0 3.188 1.5 4.688 4.688 4.688h22.5c3.312 0 3.812-2.376 3.812-3.5 0-1.126-.5-3.5-3.812-3.5H58.546v-12.5h17.125z" })));
});
const MemoForwardRef = React.memo(SvgLeOutlined);
MemoForwardRef.displayName = "Le";
export default withSystemIcon(MemoForwardRef, "SvgLeOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LeOutlined.js.map