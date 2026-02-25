import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgPersonalProjectColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#016273", d: "M7.52 11.12h1.84c1.56 0 3.06.3 3.06 1.98s-1.5 2.08-3.14 2.08H7.52v-4.06zM6.5 9C5.48 9 5 9.48 5 10.5v11.42c0 1.2.84 1.42 1.26 1.42.42 0 1.26-.22 1.26-1.42V17.3h1.94c3 0 5.5-1.08 5.5-4.2 0-2.96-2.1-4.1-5.34-4.1H6.5zM19.727 11.12h1.84c1.56 0 3.06.3 3.06 1.98s-1.5 2.08-3.14 2.08h-1.76v-4.06zM18.707 9c-1.02 0-1.5.48-1.5 1.5v11.42c0 1.2.84 1.42 1.26 1.42.42 0 1.26-.22 1.26-1.42V17.3h1.94c3 0 5.5-1.08 5.5-4.2 0-2.96-2.1-4.1-5.34-4.1h-3.12z" })));
});
const MemoForwardRef = React.memo(SvgPersonalProjectColored);
MemoForwardRef.displayName = "PersonalProject";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PersonalProjectColored.js.map