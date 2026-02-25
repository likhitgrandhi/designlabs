import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgOpenBookStarOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M82.75 8.936a1.563 1.563 0 00-3 0l-1.88 6.433-6.434 1.881a1.563 1.563 0 000 3l6.433 1.88 1.881 6.434a1.563 1.563 0 003 0l1.88-6.433 6.434-1.881a1.563 1.563 0 000-3l-6.433-1.88-1.881-6.434zM18.75 40.625c0-1.726 1.4-3.125 3.125-3.125H37.5a3.125 3.125 0 110 6.25H21.875a3.125 3.125 0 01-3.125-3.125zM21.875 53.125a3.125 3.125 0 100 6.25H37.5a3.125 3.125 0 100-6.25H21.875z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M64.063 15.625a3.125 3.125 0 110 6.25H62.5a9.375 9.375 0 00-9.375 9.375v43.749a15.556 15.556 0 019.375-3.124h21.875c1.726 0 3.125-1.4 3.125-3.125v-37.5a3.125 3.125 0 116.25 0v37.5a9.375 9.375 0 01-9.375 9.375H62.5a9.375 9.375 0 00-9.375 9.375 3.125 3.125 0 01-6.25 0 9.375 9.375 0 00-9.375-9.375H15.625A9.375 9.375 0 016.25 68.75V25a9.375 9.375 0 019.375-9.375H37.5c5.111 0 9.65 2.454 12.5 6.249a15.601 15.601 0 0112.5-6.25h1.563zM46.875 31.25v43.749a15.555 15.555 0 00-9.375-3.124H15.625A3.125 3.125 0 0112.5 68.75V25c0-1.726 1.4-3.125 3.125-3.125H37.5a9.375 9.375 0 019.375 9.375z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M59.375 40.625c0-1.726 1.4-3.125 3.125-3.125h15.625a3.125 3.125 0 110 6.25H62.5a3.125 3.125 0 01-3.125-3.125zM62.5 53.125a3.125 3.125 0 100 6.25h15.625a3.125 3.125 0 100-6.25H62.5z" })));
});
const MemoForwardRef = React.memo(SvgOpenBookStarOutlined);
MemoForwardRef.displayName = "OpenBookStar";
export default withSystemIcon(MemoForwardRef, "SvgOpenBookStarOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=OpenBookStarOutlined.js.map