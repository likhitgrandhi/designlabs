import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgBulletDotFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 62.5c-2.292 0-4.385-.559-6.278-1.676a13.058 13.058 0 01-4.546-4.546C38.06 54.385 37.5 52.292 37.5 50c0-2.31.559-4.403 1.676-6.278a12.823 12.823 0 014.546-4.517C45.615 38.068 47.708 37.5 50 37.5c2.31 0 4.403.568 6.278 1.705a12.595 12.595 0 014.517 4.517C61.932 45.597 62.5 47.689 62.5 50c0 2.292-.568 4.385-1.705 6.278a12.823 12.823 0 01-4.517 4.546C54.403 61.94 52.311 62.5 50 62.5z" })));
});
const MemoForwardRef = React.memo(SvgBulletDotFilled);
MemoForwardRef.displayName = "BulletDot";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=BulletDotFilled.js.map