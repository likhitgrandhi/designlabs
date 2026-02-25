import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgInsightsSquareOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M53.125 43.75a3.125 3.125 0 10-6.25 0v25a3.125 3.125 0 106.25 0v-25zM34.375 50c1.726 0 3.125 1.4 3.125 3.125V68.75a3.125 3.125 0 11-6.25 0V53.125c0-1.726 1.4-3.125 3.125-3.125zM68.75 31.25a3.125 3.125 0 10-6.25 0v37.5a3.125 3.125 0 106.25 0v-37.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M25 9.375C16.37 9.375 9.375 16.371 9.375 25v50c0 8.63 6.996 15.625 15.625 15.625h50c8.63 0 15.625-6.996 15.625-15.625V25c0-8.63-6.996-15.625-15.625-15.625H25zM15.625 25A9.375 9.375 0 0125 15.625h50A9.375 9.375 0 0184.375 25v50A9.375 9.375 0 0175 84.375H25A9.375 9.375 0 0115.625 75V25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgInsightsSquareOutlined);
MemoForwardRef.displayName = "InsightsSquare";
export default withSystemIcon(MemoForwardRef, "SvgInsightsSquareOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=InsightsSquareOutlined.js.map