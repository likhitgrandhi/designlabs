import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgOneDriveColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#0364B8", d: "M12.712 12l5.898 3.533 3.514-1.48a5.683 5.683 0 012.648-.452 8.78 8.78 0 00-15.838-2.645l.09-.002A6.989 6.989 0 0112.711 12z" }),
        React.createElement("path", { fill: "#0078D4", d: "M12.713 12a6.988 6.988 0 00-3.69-1.046l-.09.002a7.021 7.021 0 00-5.67 11.035l5.198-2.188 2.312-.973 5.148-2.167 2.688-1.13L12.713 12z" }),
        React.createElement("path", { fill: "#1490DF", d: "M24.771 13.601a5.69 5.69 0 00-2.647.453l-3.515 1.479 1.02.61 3.34 2 1.457.873 4.984 2.985a5.706 5.706 0 00-4.639-8.4z" }),
        React.createElement("path", { fill: "#28A8EA", d: "M18.61 15.533L3.26 21.99A7.014 7.014 0 009.022 25h15.363a5.704 5.704 0 005.024-2.999L18.61 15.533z" })));
});
const MemoForwardRef = React.memo(SvgOneDriveColored);
MemoForwardRef.displayName = "OneDrive";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=OneDriveColored.js.map