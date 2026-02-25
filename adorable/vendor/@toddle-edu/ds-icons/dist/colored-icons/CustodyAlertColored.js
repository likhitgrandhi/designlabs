import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgCustodyAlertColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#E8653A", d: "M27.088 7.561a1 1 0 00-.757-.97l-10-2.5a1 1 0 00-.485 0l-10 2.5a1 1 0 00-.758.97v5.772a15 15 0 009.23 13.847l1.77.736 1.77-.736a15 15 0 009.23-13.847V7.561zm2 5.772a17 17 0 01-10.462 15.692l-2.153.898a1 1 0 01-.77 0l-2.153-.898A17 17 0 013.088 13.333V7.561a3 3 0 012.273-2.91l10-2.5a3 3 0 011.455 0l10 2.5a3 3 0 012.272 2.91v5.772z" }),
        React.createElement("path", { fill: "#E8653A", d: "M8 10.237a1.5 1.5 0 011.123-1.452l6.5-1.687a1.5 1.5 0 01.754 0l6.5 1.687A1.5 1.5 0 0124 10.237v3.419a12 12 0 01-7.235 11.013L16 25l-.765-.331A12 12 0 018 13.656v-3.419z" }),
        React.createElement("path", { fill: "#E8653A", d: "M23.25 10.237a.75.75 0 00-.561-.725l-6.5-1.688a.75.75 0 00-.377 0l-6.5 1.688a.75.75 0 00-.562.725v3.418a11.25 11.25 0 006.782 10.325l.468.203.468-.203a11.25 11.25 0 006.782-10.325v-3.418zm1.5 3.418a12.75 12.75 0 01-7.686 11.702l-.766.331a.75.75 0 01-.596 0l-.765-.33A12.75 12.75 0 017.25 13.654v-3.418A2.25 2.25 0 018.935 8.06l6.5-1.688a2.25 2.25 0 011.13 0l6.5 1.688a2.25 2.25 0 011.685 2.177v3.418z" })));
});
const MemoForwardRef = React.memo(SvgCustodyAlertColored);
MemoForwardRef.displayName = "CustodyAlert";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=CustodyAlertColored.js.map