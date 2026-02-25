import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgWrapTextOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M4 28V4a1 1 0 012 0v24a1 1 0 11-2 0zm22 0V4a1 1 0 112 0v24a1 1 0 11-2 0zM21 16a4 4 0 00-4-4h-7a1 1 0 110-2h7a6 6 0 010 12h-6.556a1 1 0 010-2H17a4 4 0 004-4z" }),
        React.createElement("path", { d: "M12.293 25.707a1 1 0 101.414-1.414L10.414 21l3.293-3.293.068-.076a1 1 0 00-1.406-1.406l-.076.068-4 4a1 1 0 000 1.414l4 4z" })));
});
const MemoForwardRef = React.memo(SvgWrapTextOutlined);
MemoForwardRef.displayName = "WrapText";
export default withSystemIcon(MemoForwardRef, "SvgWrapTextOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=WrapTextOutlined.js.map