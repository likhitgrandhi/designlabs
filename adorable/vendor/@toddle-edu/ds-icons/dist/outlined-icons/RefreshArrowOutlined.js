import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgRefreshArrowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M24.844 9.486c.451-.333.551-.973.181-1.395a12 12 0 10.858 14.716c.318-.462.145-1.086-.343-1.364-.487-.278-1.104-.105-1.43.352a9.968 9.968 0 11-.728-12.493c.377.416 1.01.517 1.462.184z" }),
        React.createElement("path", { d: "M24.5 5a1 1 0 011.999 0l.004 4.999a1 1 0 01-1 1L20.5 11a1 1 0 110-2H24.5L24.5 5z" })));
});
const MemoForwardRef = React.memo(SvgRefreshArrowOutlined);
MemoForwardRef.displayName = "RefreshArrow";
export default withSystemIcon(MemoForwardRef, "SvgRefreshArrowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=RefreshArrowOutlined.js.map