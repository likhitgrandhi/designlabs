import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgWorkbookColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#FFAB00", fillRule: "evenodd", d: "M13.904 19H6.096a.096.096 0 00-.096.096v7.808c0 .053.043.096.096.096h7.808a.096.096 0 00.096-.096v-7.808a.096.096 0 00-.096-.096zm-7.808-2A2.096 2.096 0 004 19.096v7.808C4 28.062 4.939 29 6.096 29h7.808A2.096 2.096 0 0016 26.904v-7.808A2.096 2.096 0 0013.904 17H6.096z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#2EAA8B", fillRule: "evenodd", d: "M16.919 4.825l-5.16 8.027a.131.131 0 00-.017.033.044.044 0 00-.002.013c0 .01.002.029.015.052a.11.11 0 00.036.041.042.042 0 00.011.005.135.135 0 00.038.004h10.32a.135.135 0 00.038-.004.042.042 0 00.011-.005.11.11 0 00.036-.041.11.11 0 00.015-.052c0-.005 0-.008-.002-.013a.138.138 0 00-.017-.033l-5.16-8.027c-.016-.025-.027-.031-.032-.034A.107.107 0 0017 4.78a.107.107 0 00-.049.01c-.005.003-.016.009-.032.034zm-1.682-1.082l-5.16 8.027C9.18 13.165 10.18 15 11.84 15h10.32c1.659 0 2.66-1.835 1.764-3.23l-5.16-8.027a2.096 2.096 0 00-3.527 0z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#FF7712", fillRule: "evenodd", d: "M24 27a4 4 0 100-8 4 4 0 000 8zm0 2a6 6 0 100-12 6 6 0 000 12z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgWorkbookColored);
MemoForwardRef.displayName = "Workbook";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=WorkbookColored.js.map