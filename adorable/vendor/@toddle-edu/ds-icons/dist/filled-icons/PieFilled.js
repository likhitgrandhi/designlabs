import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgPieFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M46.875 6.36C24.171 7.962 6.25 26.888 6.25 50c0 23.112 17.921 42.038 40.625 43.64V6.36zm6.25 87.28C75.829 92.038 93.75 73.112 93.75 50a43.58 43.58 0 00-10.683-28.648L53.125 51.294V93.64zm25.523-76.707L53.125 42.456V6.36a43.565 43.565 0 0125.523 10.573z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPieFilled);
MemoForwardRef.displayName = "Pie";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=PieFilled.js.map