import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgVideoOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M21.875 18.75c-8.63 0-15.625 6.995-15.625 15.625v31.25c0 8.63 6.996 15.625 15.625 15.625h37.5C68.005 81.25 75 74.254 75 65.625v-4.956l8.08 8.081c3.938 3.937 10.67 1.149 10.67-4.42V34.798c0-5.299-6.18-8.194-10.251-4.801L75 37.078v-2.703c0-8.63-6.996-15.625-15.625-15.625h-37.5zM75 45.214v6.617l12.5 12.5V34.797L75 45.214zm-6.25-10.839A9.375 9.375 0 0059.375 25h-37.5a9.375 9.375 0 00-9.375 9.375v31.25A9.375 9.375 0 0021.875 75h37.5a9.375 9.375 0 009.375-9.375v-31.25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgVideoOutlined);
MemoForwardRef.displayName = "Video";
export default withSystemIcon(MemoForwardRef, "SvgVideoOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=VideoOutlined.js.map