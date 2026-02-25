import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSquareCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M20 5a4 4 0 01-7.995.206L12 5H6.09A1.09 1.09 0 005 6.09V12a4 4 0 010 8v5.91c0 .602.488 1.09 1.09 1.09H12a4 4 0 018 0h5.91A1.09 1.09 0 0027 25.91V20a4 4 0 010-8V6.09A1.09 1.09 0 0025.91 5H20zm-6 0a2 2 0 104 0v-.623C18 3.617 18.616 3 19.377 3h6.532A3.09 3.09 0 0129 6.09v6.65A1.26 1.26 0 0127.74 14H27a2 2 0 100 4h.74c.696 0 1.26.564 1.26 1.26v6.65A3.09 3.09 0 0125.91 29h-6.65A1.26 1.26 0 0118 27.74V27a2 2 0 00-4 0v.74A1.26 1.26 0 0112.74 29H6.09A3.091 3.091 0 013 25.91v-6.65c0-.696.565-1.26 1.26-1.26H5a2 2 0 100-4h-.74A1.26 1.26 0 013 12.74V6.09A3.09 3.09 0 016.09 3h6.533C13.383 3 14 3.617 14 4.377V5z" }),
        React.createElement("path", { d: "M18 16a2 2 0 10-2 2v2a4 4 0 110-8 4 4 0 010 8v-2a2 2 0 002-2z" })));
});
const MemoForwardRef = React.memo(SvgSquareCircleOutlined);
MemoForwardRef.displayName = "SquareCircle";
export default withSystemIcon(MemoForwardRef, "SvgSquareCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SquareCircleOutlined.js.map