import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCalculatorOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M26 7a3 3 0 00-3-3H9a3 3 0 00-3 3v18a3 3 0 003 3h14a3 3 0 003-3V7zm2 18a5 5 0 01-5 5H9a5 5 0 01-5-5V7a5 5 0 015-5h14a5 5 0 015 5v18z" }),
        React.createElement("path", { d: "M9.5 23.5a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0zM9.5 18.5a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0zM14.5 23.5a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0zM14.5 18.5a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0zM19.5 23.5a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0zM19.5 18.5a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0zM21 12v2H11v-2h10zm0-3H11v5l-.204-.01A2 2 0 019 12V9a2 2 0 012-2h10a2 2 0 012 2v3a2 2 0 01-2 2V9z" })));
});
const MemoForwardRef = React.memo(SvgCalculatorOutlined);
MemoForwardRef.displayName = "Calculator";
export default withSystemIcon(MemoForwardRef, "SvgCalculatorOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CalculatorOutlined.js.map