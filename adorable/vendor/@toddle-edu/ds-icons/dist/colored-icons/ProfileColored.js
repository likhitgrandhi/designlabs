import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgProfileColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#0AAEC2", d: "M16 29c7.18 0 13-5.82 13-13S23.18 3 16 3 3 8.82 3 16s5.82 13 13 13z" }),
        React.createElement("mask", { id: "ProfileColored_svg__a", width: 26, height: 26, x: 3, y: 3, maskUnits: "userSpaceOnUse" },
            React.createElement("path", { fill: "#E3E3FC", stroke: "#E3E3FC", strokeMiterlimit: 10, strokeWidth: 2, d: "M28 16c0 6.627-5.373 12-12 12S4 22.627 4 16 9.373 4 16 4s12 5.373 12 12z" })),
        React.createElement("g", { mask: "url(#ProfileColored_svg__a)" },
            React.createElement("path", { fill: "#fff", d: "M6.507 26.718C7.801 22.721 11.447 20 16 20c4.554 0 8.2 2.721 9.494 6.718C26.06 28.47 24.508 30 22.667 30H9.334c-1.841 0-3.394-1.53-2.827-3.282zM16 18a4 4 0 100-8 4 4 0 000 8z" }),
            React.createElement("path", { fill: "#0AAEC2", fillRule: "evenodd", d: "M16 27c6.075 0 11-4.925 11-11S22.075 5 16 5 5 9.925 5 16s4.925 11 11 11zm13-11c0 7.18-5.82 13-13 13S3 23.18 3 16 8.82 3 16 3s13 5.82 13 13z", clipRule: "evenodd" }))));
});
const MemoForwardRef = React.memo(SvgProfileColored);
MemoForwardRef.displayName = "Profile";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ProfileColored.js.map