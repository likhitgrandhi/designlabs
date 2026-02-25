import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgFilterFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M13.795 12.5c-5.569 0-8.357 6.732-4.42 10.67L37.5 51.293V75c0 .927.412 1.807 1.125 2.4l13.624 11.354c4.07 3.393 10.251.498 10.251-4.801V51.294L90.625 23.17c3.938-3.937 1.149-10.669-4.42-10.669h-72.41z" })));
});
const MemoForwardRef = React.memo(SvgFilterFilled);
MemoForwardRef.displayName = "Filter";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=FilterFilled.js.map