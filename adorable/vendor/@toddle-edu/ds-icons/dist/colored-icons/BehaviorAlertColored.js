import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgBehaviorAlertColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#F04F7B", d: "M11.188 15.125a4.812 4.812 0 119.624 0 4.812 4.812 0 01-9.625 0zm13.798 6.254a.899.899 0 00-1.188.264c-.188.26-.39.51-.603.749a8.724 8.724 0 00-2.383-2.334.437.437 0 00-.529.035 6.541 6.541 0 01-8.56 0 .437.437 0 00-.536-.035 8.719 8.719 0 00-2.383 2.33 9.588 9.588 0 01-2.389-5.513H8.1a.898.898 0 00.732-.359.875.875 0 00-.088-1.135L6.12 12.756a.874.874 0 00-1.238 0L2.256 15.38a.875.875 0 00-.088 1.135.898.898 0 00.732.359h1.758a11.375 11.375 0 0020.582 5.76.874.874 0 00-.254-1.256zm4.947-5.714a.875.875 0 00-.808-.54h-1.783A11.374 11.374 0 006.76 9.365a.875.875 0 101.422 1.02 9.625 9.625 0 0117.403 4.74h-1.71a.875.875 0 00-.619 1.494l2.625 2.625a.872.872 0 001.238 0l2.625-2.625a.875.875 0 00.19-.954z" })));
});
const MemoForwardRef = React.memo(SvgBehaviorAlertColored);
MemoForwardRef.displayName = "BehaviorAlert";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=BehaviorAlertColored.js.map