import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPictureInPictureOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M46.875 28.125A9.375 9.375 0 0037.5 37.5V50a9.375 9.375 0 009.375 9.375h25A9.375 9.375 0 0081.25 50V37.5a9.375 9.375 0 00-9.375-9.375h-25zM43.75 37.5c0-1.726 1.4-3.125 3.125-3.125h25c1.726 0 3.125 1.4 3.125 3.125V50c0 1.726-1.4 3.125-3.125 3.125h-25A3.125 3.125 0 0143.75 50V37.5z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M21.875 15.625c-8.63 0-15.625 6.996-15.625 15.625v37.5c0 8.63 6.996 15.625 15.625 15.625h56.25c8.63 0 15.625-6.996 15.625-15.625v-37.5c0-8.63-6.996-15.625-15.625-15.625h-56.25zM12.5 31.25a9.375 9.375 0 019.375-9.375h56.25A9.375 9.375 0 0187.5 31.25v37.5a9.375 9.375 0 01-9.375 9.375h-56.25A9.375 9.375 0 0112.5 68.75v-37.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPictureInPictureOutlined);
MemoForwardRef.displayName = "PictureInPicture";
export default withSystemIcon(MemoForwardRef, "SvgPictureInPictureOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PictureInPictureOutlined.js.map