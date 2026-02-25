import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgMedicalAlertColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#B646EE", d: "M4.088 7.562a2 2 0 011.515-1.94l10-2.5a2 2 0 01.97 0l10 2.5a2 2 0 011.515 1.94v5.771a16 16 0 01-9.846 14.77L16.088 29l-2.154-.898a16 16 0 01-9.846-14.769V7.562z" }),
        React.createElement("path", { fill: "#B646EE", d: "M27.088 7.561a1 1 0 00-.757-.97l-10-2.5a1 1 0 00-.485 0l-10 2.5a1 1 0 00-.758.97v5.772a15 15 0 009.23 13.847l1.77.736 1.77-.736a15 15 0 009.23-13.847V7.561zm2 5.772a17 17 0 01-10.462 15.692l-2.153.898a1 1 0 01-.77 0l-2.153-.898A17 17 0 013.088 13.333V7.561a3 3 0 012.273-2.91l10-2.5a3 3 0 011.455 0l10 2.5a3 3 0 012.272 2.91v5.772z" }),
        React.createElement("path", { fill: "#fff", d: "M15.83 10a1 1 0 011 1v3.696l3.57-.956a1 1 0 11.518 1.932l-3.156.846 2.31 2.31a1 1 0 01-1.414 1.414l-2.829-2.829-2.828 2.83a1 1 0 11-1.414-1.415l2.31-2.311-3.156-.845a1 1 0 01.518-1.932l3.571.956V11a1 1 0 011-1z" })));
});
const MemoForwardRef = React.memo(SvgMedicalAlertColored);
MemoForwardRef.displayName = "MedicalAlert";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=MedicalAlertColored.js.map