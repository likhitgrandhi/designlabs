import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgBoltFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M62.487 9.658a3.125 3.125 0 00-5.322-2.493l-43.75 43.75a3.125 3.125 0 001.83 5.312l21.994 2.7-2.851 31.416a3.125 3.125 0 005.322 2.492l43.75-43.75a3.125 3.125 0 00-1.83-5.312l-21.994-2.699 2.851-31.416z" })));
});
const MemoForwardRef = React.memo(SvgBoltFilled);
MemoForwardRef.displayName = "Bolt";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=BoltFilled.js.map