import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgThumbsUpOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M44.08 11.102a3.125 3.125 0 012.795-1.727H50a9.375 9.375 0 019.375 9.375v12.5h16.188c9.784 0 17.16 8.889 15.358 18.505l-4.688 25A15.625 15.625 0 0170.876 87.5H15.625a9.375 9.375 0 01-9.375-9.375V50a9.375 9.375 0 019.375-9.375h13.694l14.76-29.523zm-9.705 33.386V81.25h36.5a9.375 9.375 0 009.215-7.647l4.688-25c1.082-5.77-3.345-11.103-9.215-11.103H56.25a3.126 3.126 0 01-3.125-3.125V18.75c0-1.726-1.4-3.125-3.125-3.125h-1.194L34.375 44.488zM12.5 50c0-1.726 1.4-3.125 3.125-3.125h12.5V81.25h-12.5a3.125 3.125 0 01-3.125-3.125V50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgThumbsUpOutlined);
MemoForwardRef.displayName = "ThumbsUp";
export default withSystemIcon(MemoForwardRef, "SvgThumbsUpOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ThumbsUpOutlined.js.map