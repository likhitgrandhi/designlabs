import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgVolumeHighOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M31.943 68.75H14.488a9.375 9.375 0 01-9.375-9.375v-18.75a9.375 9.375 0 019.375-9.375h17.455l18.75-18.75c3.938-3.937 10.67-1.149 10.67 4.42v66.16c0 5.569-6.732 8.357-10.67 4.42l-18.75-18.75zm23.17 14.33V16.92l-18.75 18.75v28.66l18.75 18.75zm-25-20.58H14.488a3.125 3.125 0 01-3.125-3.125v-18.75c0-1.726 1.399-3.125 3.125-3.125h15.625v25z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M74.621 36.742a3.125 3.125 0 10-4.42 4.42c4.883 4.88 4.883 12.795 0 17.677a3.125 3.125 0 004.42 4.42c7.323-7.323 7.323-19.195 0-26.517z" }),
        React.createElement("path", { d: "M79.04 27.903a3.125 3.125 0 014.42 0c12.203 12.204 12.203 31.99 0 44.194a3.125 3.125 0 01-4.42-4.42c9.763-9.763 9.763-25.592 0-35.355a3.125 3.125 0 010-4.42z" })));
});
const MemoForwardRef = React.memo(SvgVolumeHighOutlined);
MemoForwardRef.displayName = "VolumeHigh";
export default withSystemIcon(MemoForwardRef, "SvgVolumeHighOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=VolumeHighOutlined.js.map