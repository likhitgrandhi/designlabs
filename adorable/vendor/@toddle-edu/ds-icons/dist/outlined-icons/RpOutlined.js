import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgRpOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M24.5 13a1.75 1.75 0 00-1.75-1.75H19.5v3.5h3.25A1.75 1.75 0 0024.5 13zm2.5 0a4.25 4.25 0 01-4.25 4.25H19.5V22a1.25 1.25 0 11-2.5 0V10.833c0-1.15.933-2.083 2.083-2.083h3.667A4.25 4.25 0 0127 13zM12.5 13a1.75 1.75 0 00-1.75-1.75H7.5v3.5h3.25A1.75 1.75 0 0012.5 13zm2.5 0a4.25 4.25 0 01-4.25 4.25H7.5V22A1.25 1.25 0 115 22V10.833c0-1.15.933-2.083 2.083-2.083h3.667A4.25 4.25 0 0115 13z" }),
        React.createElement("path", { d: "M14.83 21.37l.059.113a1.25 1.25 0 01-2.149 1.254l-.07-.107-3.5-6 2.16-1.26 3.5 6z" })));
});
const MemoForwardRef = React.memo(SvgRpOutlined);
MemoForwardRef.displayName = "Rp";
export default withSystemIcon(MemoForwardRef, "SvgRpOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=RpOutlined.js.map