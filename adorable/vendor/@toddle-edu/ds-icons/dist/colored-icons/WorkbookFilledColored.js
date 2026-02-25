import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgWorkbookFilledColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#E8653A", d: "M4 19a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8z" }),
        React.createElement("path", { fill: "#F04F7B", d: "M18 23a6 6 0 1112 0 6 6 0 01-12 0z" }),
        React.createElement("path", { fill: "#00A181", d: "M9.981 11.918l5.337-8.301a2 2 0 013.364 0l5.337 8.301c.856 1.332-.1 3.082-1.682 3.082H11.663c-1.582 0-2.538-1.75-1.682-3.082z" })));
});
const MemoForwardRef = React.memo(SvgWorkbookFilledColored);
MemoForwardRef.displayName = "WorkbookFilled";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=WorkbookFilledColored.js.map