import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgCompassBrand = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#1287FA", d: "M11.653 1.853a.198.198 0 01.133-.249 15 15 0 018.494.02.198.198 0 01.132.249l-.493 1.578a.202.202 0 01-.25.133 12.946 12.946 0 00-7.28-.017.202.202 0 01-.25-.134l-.486-1.58zM13.2 17.603L12 22l4.397-1.2a2 2 0 001.404-1.403L19 15l-4.397 1.2a2 2 0 00-1.404 1.403z" }),
        React.createElement("path", { fill: "#1287FA", fillRule: "evenodd", d: "M16 28c5.523 0 10-4.477 10-10S21.523 8 16 8 6 12.477 6 18s4.477 10 10 10zm0 2c6.627 0 12-5.373 12-12S22.627 6 16 6 4 11.373 4 18s5.373 12 12 12z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCompassBrand);
MemoForwardRef.displayName = "Compass";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=CompassBrand.js.map