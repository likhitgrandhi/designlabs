import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTextAlignRightOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M12.5 18.75a3.125 3.125 0 100 6.25h75a3.125 3.125 0 100-6.25h-75zM12.5 56.25a3.125 3.125 0 100 6.25h75a3.125 3.125 0 100-6.25h-75zM34.375 40.625c0-1.726 1.4-3.125 3.125-3.125h50a3.125 3.125 0 110 6.25h-50a3.125 3.125 0 01-3.125-3.125zM37.5 75a3.125 3.125 0 100 6.25h50a3.125 3.125 0 100-6.25h-50z" })));
});
const MemoForwardRef = React.memo(SvgTextAlignRightOutlined);
MemoForwardRef.displayName = "TextAlignRight";
export default withSystemIcon(MemoForwardRef, "SvgTextAlignRightOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TextAlignRightOutlined.js.map