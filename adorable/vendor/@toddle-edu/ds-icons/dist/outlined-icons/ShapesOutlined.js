import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgShapesOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M35.425 79.227H18.75a9.375 9.375 0 01-9.375-9.375v-31.25a9.375 9.375 0 019.375-9.375h20.039C43.162 19.373 53.032 12.5 64.509 12.5c15.532 0 28.124 12.592 28.124 28.125 0 9.209-4.426 17.384-11.267 22.515l8.756 13.747c1.851 2.908 1.596 6.246-.02 8.76-1.597 2.482-4.47 4.127-7.815 4.127H44.291c-3.345 0-6.218-1.645-7.814-4.127-1.196-1.859-1.647-4.168-1.052-6.42zm7.208-38.602c0-12.081 9.794-21.875 21.875-21.875s21.875 9.794 21.875 21.875c0 6.992-3.28 13.218-8.387 17.223l-6.872-10.791c-1.819-2.855-4.928-4.158-7.835-4.158-2.906 0-6.016 1.303-7.834 4.158l-6.008 9.433a21.813 21.813 0 01-6.814-15.865zm3.408 21.213c-5.918-5.156-9.658-12.748-9.658-21.213 0-1.758.161-3.48.47-5.148H18.75a3.125 3.125 0 00-3.125 3.125v31.25c0 1.726 1.4 3.125 3.125 3.125h20.197l7.094-11.139zm14.685-11.424c.485-.761 1.422-1.265 2.563-1.265 1.14 0 2.078.504 2.563 1.265l18.998 29.83c.44.691.398 1.394-.005 2.022-.425.66-1.297 1.258-2.558 1.258H44.291c-1.26 0-2.133-.598-2.558-1.258-.403-.628-.445-1.33-.005-2.021l18.998-29.83z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgShapesOutlined);
MemoForwardRef.displayName = "Shapes";
export default withSystemIcon(MemoForwardRef, "SvgShapesOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ShapesOutlined.js.map