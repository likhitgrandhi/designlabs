import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgMicrosoftColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#F75961", d: "M4 4h12v12H4z" }),
        React.createElement("path", { fill: "#00A4EF", d: "M4 16h12v12H4z" }),
        React.createElement("path", { fill: "#8BC216", d: "M16 4h12v12H16z" }),
        React.createElement("path", { fill: "#FFAB00", d: "M16 16h12v12H16z" })));
});
const MemoForwardRef = React.memo(SvgMicrosoftColored);
MemoForwardRef.displayName = "Microsoft";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=MicrosoftColored.js.map