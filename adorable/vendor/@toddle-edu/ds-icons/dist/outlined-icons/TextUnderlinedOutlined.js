import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTextUnderlinedOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M25 12.5a3.125 3.125 0 10-6.25 0v34.375c0 17.259 13.991 31.25 31.25 31.25s31.25-13.991 31.25-31.25V12.5a3.125 3.125 0 10-6.25 0v34.375c0 13.807-11.193 25-25 25s-25-11.193-25-25V12.5zM15.625 87.5a3.125 3.125 0 100 6.25h68.75a3.125 3.125 0 100-6.25h-68.75z" })));
});
const MemoForwardRef = React.memo(SvgTextUnderlinedOutlined);
MemoForwardRef.displayName = "TextUnderlined";
export default withSystemIcon(MemoForwardRef, "SvgTextUnderlinedOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TextUnderlinedOutlined.js.map