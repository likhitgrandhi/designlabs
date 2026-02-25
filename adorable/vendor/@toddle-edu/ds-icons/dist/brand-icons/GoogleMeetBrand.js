import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgGoogleMeetBrand = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#00832D", d: "M17.84 16l2.73 3.25 3.67 2.443.64-5.674-.64-5.546-3.74 2.146L17.84 16z" }),
        React.createElement("path", { fill: "#0066DA", d: "M2 20.166v4.833c0 1.105.86 2 1.92 2h4.64l.96-3.653L8.5 21l-3.124-1.834-3.376 1z" }),
        React.createElement("path", { fill: "#E94235", d: "M8.56 5L2 10.833l3.376 1 3.184-1 .944-3.137L8.56 5z" }),
        React.createElement("path", { fill: "#2684FC", d: "M8.56 10.833H2v10.333h6.56V10.833z" }),
        React.createElement("path", { fill: "#00AC47", d: "M28.432 6.893l-4.192 3.58v11.22l4.211 3.596c.63.514 1.552.045 1.552-.79V7.667c0-.845-.942-1.308-1.571-.773zM17.84 15.999v5.167H8.56V27L22.5 27c1.06 0 1.74.105 1.74-1v-4.307l-6.4-5.694z" }),
        React.createElement("path", { fill: "#FFBA00", d: "M22.5 5H8.56v5.833h9.28v5.166l6.4-5.523V6c0-1.104-.68-1-1.74-1z" })));
});
const MemoForwardRef = React.memo(SvgGoogleMeetBrand);
MemoForwardRef.displayName = "GoogleMeet";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=GoogleMeetBrand.js.map