import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTextTOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M6.25 12.5c0-1.726 1.4-3.125 3.125-3.125h67.708a3.125 3.125 0 110 6.25h-30.73V87.5a3.125 3.125 0 11-6.25 0V15.625H9.375A3.125 3.125 0 016.25 12.5z" }),
        React.createElement("path", { d: "M90.625 53.125a3.125 3.125 0 110 6.25h-12.5V87.5a3.125 3.125 0 11-6.25 0V59.375h-12.5a3.125 3.125 0 110-6.25h31.25z" })));
});
const MemoForwardRef = React.memo(SvgTextTOutlined);
MemoForwardRef.displayName = "TextT";
export default withSystemIcon(MemoForwardRef, "SvgTextTOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TextTOutlined.js.map