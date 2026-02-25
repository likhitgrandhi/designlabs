import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgThumbsDownOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M15.625 59.375A9.375 9.375 0 016.25 50V21.875a9.375 9.375 0 019.375-9.375h55.25a15.625 15.625 0 0115.358 12.745l4.688 25c1.803 9.616-5.574 18.505-15.358 18.505H59.375v12.5A9.375 9.375 0 0150 90.625h-3.125a3.125 3.125 0 01-2.795-1.728L29.319 59.375H15.625zm18.75-3.863l14.431 28.863H50c1.726 0 3.125-1.4 3.125-3.125V65.625A3.122 3.122 0 0156.25 62.5h19.313c5.87 0 10.297-5.333 9.215-11.103l-4.688-25a9.375 9.375 0 00-9.214-7.647H34.375v36.762zM12.5 50c0 1.726 1.4 3.125 3.125 3.125h12.5V18.75h-12.5a3.125 3.125 0 00-3.125 3.125V50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgThumbsDownOutlined);
MemoForwardRef.displayName = "ThumbsDown";
export default withSystemIcon(MemoForwardRef, "SvgThumbsDownOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ThumbsDownOutlined.js.map