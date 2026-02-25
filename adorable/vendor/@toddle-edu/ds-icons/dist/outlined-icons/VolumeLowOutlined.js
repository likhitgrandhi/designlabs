import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgVolumeLowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M33.08 31.25H15.626a9.375 9.375 0 00-9.375 9.375v18.75a9.375 9.375 0 009.375 9.375h17.456L51.83 87.5c3.937 3.937 10.669 1.149 10.669-4.42V16.92c0-5.569-6.732-8.357-10.67-4.42L33.08 31.25zm23.17-14.33v66.16L37.5 64.33V35.67l18.75-18.75zm-25 20.58v25H15.625a3.125 3.125 0 01-3.125-3.125v-18.75c0-1.726 1.4-3.125 3.125-3.125H31.25z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M71.34 36.742a3.125 3.125 0 014.418 0c7.323 7.322 7.323 19.194 0 26.516a3.125 3.125 0 01-4.419-4.42c4.882-4.88 4.882-12.795 0-17.677a3.125 3.125 0 010-4.42z" })));
});
const MemoForwardRef = React.memo(SvgVolumeLowOutlined);
MemoForwardRef.displayName = "VolumeLow";
export default withSystemIcon(MemoForwardRef, "SvgVolumeLowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=VolumeLowOutlined.js.map