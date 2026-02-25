import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPlaceholderFileOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M31.25 15.625A9.375 9.375 0 0021.875 25v50a9.375 9.375 0 009.375 9.375h37.5A9.375 9.375 0 0078.125 75V38.794l-23.17-23.169H31.25zM15.625 25c0-8.63 6.996-15.625 15.625-15.625h25c.829 0 1.624.33 2.21.915l25 25c.586.586.915 1.381.915 2.21V75c0 8.63-6.996 15.625-15.625 15.625h-37.5c-8.63 0-15.625-6.996-15.625-15.625V25z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M55.054 9.613a3.125 3.125 0 013.406.677l25 25a3.125 3.125 0 01-2.21 5.335h-12.5c-8.63 0-15.625-6.995-15.625-15.625V12.5c0-1.264.761-2.403 1.93-2.887zm4.321 10.431V25a9.375 9.375 0 009.375 9.375h4.956l-14.331-14.33z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPlaceholderFileOutlined);
MemoForwardRef.displayName = "PlaceholderFile";
export default withSystemIcon(MemoForwardRef, "SvgPlaceholderFileOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PlaceholderFileOutlined.js.map