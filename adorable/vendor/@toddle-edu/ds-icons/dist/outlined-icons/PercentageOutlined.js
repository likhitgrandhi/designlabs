import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPercentageOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M86.585 13.415a3.125 3.125 0 010 4.42l-68.75 68.75a3.125 3.125 0 11-4.42-4.42l68.75-68.75a3.125 3.125 0 014.42 0z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M12.5 28.125c0-8.63 6.996-15.625 15.625-15.625 8.63 0 15.625 6.996 15.625 15.625 0 8.63-6.996 15.625-15.625 15.625-8.63 0-15.625-6.996-15.625-15.625zm15.625-9.375a9.375 9.375 0 100 18.75 9.375 9.375 0 100-18.75zM71.875 56.25c-8.63 0-15.625 6.996-15.625 15.625 0 8.63 6.996 15.625 15.625 15.625 8.63 0 15.625-6.996 15.625-15.625 0-8.63-6.996-15.625-15.625-15.625zM62.5 71.875a9.375 9.375 0 1118.75 0 9.375 9.375 0 11-18.75 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPercentageOutlined);
MemoForwardRef.displayName = "Percentage";
export default withSystemIcon(MemoForwardRef, "SvgPercentageOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PercentageOutlined.js.map