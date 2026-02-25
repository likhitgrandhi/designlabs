import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPlayCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M45.483 34.9a3.125 3.125 0 00-4.858 2.6v25a3.125 3.125 0 004.858 2.6l18.75-12.5a3.125 3.125 0 000-5.2l-18.75-12.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M93.75 50c0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50 6.25 25.837 25.838 6.25 50 6.25S93.75 25.837 93.75 50zM50 87.5c20.71 0 37.5-16.79 37.5-37.5S70.71 12.5 50 12.5 12.5 29.29 12.5 50 29.29 87.5 50 87.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPlayCircleOutlined);
MemoForwardRef.displayName = "PlayCircle";
export default withSystemIcon(MemoForwardRef, "SvgPlayCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PlayCircleOutlined.js.map