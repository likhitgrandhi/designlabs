import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgUnsplashColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#000", d: "M11.5 10.75V4h9v6.75h-9zm9 3.75H28V28H4V14.5h7.5v6.75h9V14.5z" })));
});
const MemoForwardRef = React.memo(SvgUnsplashColored);
MemoForwardRef.displayName = "Unsplash";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=UnsplashColored.js.map