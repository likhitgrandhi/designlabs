import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgShareCurveOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M58.46 13.415a3.125 3.125 0 00-5.335 2.21v18.75h-6.25C24.438 34.375 6.25 52.563 6.25 75a3.125 3.125 0 106.25 0 9.375 9.375 0 019.375-9.375h31.25v18.75a3.125 3.125 0 005.335 2.21L92.835 52.21a3.125 3.125 0 000-4.42L58.46 13.415zm.852 48.455a3.134 3.134 0 01.063.63v14.33L86.205 50l-26.83-26.83V37.5a3.126 3.126 0 01-3.125 3.125h-9.375c-13.874 0-25.828 8.22-31.259 20.054a15.572 15.572 0 016.259-1.304H56.25c1.51 0 2.77 1.071 3.062 2.495z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgShareCurveOutlined);
MemoForwardRef.displayName = "ShareCurve";
export default withSystemIcon(MemoForwardRef, "SvgShareCurveOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ShareCurveOutlined.js.map