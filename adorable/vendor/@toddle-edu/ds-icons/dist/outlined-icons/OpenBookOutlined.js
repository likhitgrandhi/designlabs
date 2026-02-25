import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgOpenBookOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50.007 90.625h34.368a9.375 9.375 0 009.375-9.375v-50a9.375 9.375 0 00-9.375-9.375h-6.25v-5.512c0-6.97-7.334-11.502-13.567-8.385l-12.5 6.25A9.371 9.371 0 0050 15.624a9.37 9.37 0 00-2.057-1.398l-12.5-6.25c-6.234-3.116-13.568 1.417-13.568 8.386v5.512h-6.25A9.375 9.375 0 006.25 31.25v50a9.375 9.375 0 009.375 9.375H50.007zm21.868-74.262c0-2.323-2.445-3.834-4.522-2.795l-12.5 6.25a3.125 3.125 0 00-1.728 2.795v59.249l17.281-10.8a3.125 3.125 0 001.469-2.65v-52.05zm-25 6.25a3.125 3.125 0 00-1.727-2.795l-12.5-6.25c-2.078-1.04-4.523.472-4.523 2.795v54.775c0 1.183.669 2.265 1.727 2.795l17.023 8.51v-59.83zM36.762 84.375H15.625A3.125 3.125 0 0112.5 81.25v-50c0-1.726 1.4-3.125 3.125-3.125h6.25v43.013a9.375 9.375 0 005.183 8.385l9.704 4.852zm41.363-15.964V28.125h6.25c1.726 0 3.125 1.4 3.125 3.125v50c0 1.726-1.4 3.125-3.125 3.125H60.896l12.823-8.014a9.375 9.375 0 004.406-7.95z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgOpenBookOutlined);
MemoForwardRef.displayName = "OpenBook";
export default withSystemIcon(MemoForwardRef, "SvgOpenBookOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=OpenBookOutlined.js.map