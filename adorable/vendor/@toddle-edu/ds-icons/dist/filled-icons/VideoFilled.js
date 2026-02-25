import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgVideoFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M21.875 15.625c-8.63 0-15.625 6.996-15.625 15.625v37.5c0 8.63 6.996 15.625 15.625 15.625h37.5C68.005 84.375 75 77.379 75 68.75v-37.5c0-8.63-6.996-15.625-15.625-15.625h-37.5zM78.125 63.794v-29.32l10.5-8.75a3.125 3.125 0 015.125 2.401v43.75a3.125 3.125 0 01-5.335 2.21l-10.29-10.29z" })));
});
const MemoForwardRef = React.memo(SvgVideoFilled);
MemoForwardRef.displayName = "Video";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=VideoFilled.js.map