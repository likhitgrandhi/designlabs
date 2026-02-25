import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgImageRectangleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M70.313 46.875c6.04 0 10.937-4.897 10.937-10.938C81.25 29.898 76.353 25 70.312 25c-6.04 0-10.937 4.897-10.937 10.938 0 6.04 4.897 10.937 10.938 10.937zM75 35.937a4.688 4.688 0 11-9.375 0 4.688 4.688 0 019.375 0z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 27.083c0-8.523 7.972-14.583 16.667-14.583h54.166c8.695 0 16.667 6.06 16.667 14.583v45.834c0 8.523-7.972 14.583-16.667 14.583H22.917c-8.695 0-16.667-6.06-16.667-14.583V27.083zm16.667-8.333c-6.263 0-10.417 4.2-10.417 8.333v34.123l13.952-13.952c6.102-6.102 15.995-6.102 22.097 0L81.694 80.4c3.608-1.435 5.806-4.477 5.806-7.483V27.083c0-4.133-4.154-8.333-10.417-8.333H22.917zM12.5 72.917v-2.872l18.371-18.372a9.375 9.375 0 0113.258 0L73.706 81.25h-50.79c-6.262 0-10.416-4.2-10.416-8.333z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgImageRectangleOutlined);
MemoForwardRef.displayName = "ImageRectangle";
export default withSystemIcon(MemoForwardRef, "SvgImageRectangleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ImageRectangleOutlined.js.map