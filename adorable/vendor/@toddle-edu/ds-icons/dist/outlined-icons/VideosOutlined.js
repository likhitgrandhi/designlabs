import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgVideosOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M48.75 47.5a3.125 3.125 0 00-5 2.5v18.75a3.125 3.125 0 005 2.5l12.5-9.375a3.125 3.125 0 000-5L48.75 47.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M25 9.375C16.37 9.375 9.375 16.371 9.375 25v50c0 8.63 6.996 15.625 15.625 15.625h50c8.63 0 15.625-6.996 15.625-15.625V25c0-8.63-6.996-15.625-15.625-15.625H25zm9.375 6.25H25A9.375 9.375 0 0015.625 25v3.125h18.75v-12.5zm6.25 12.5v-12.5h18.75v12.5h-18.75zm-25 6.25V75A9.375 9.375 0 0025 84.375h50A9.375 9.375 0 0084.375 75V34.375h-68.75zm50-18.75v12.5h18.75V25A9.375 9.375 0 0075 15.625h-9.375z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgVideosOutlined);
MemoForwardRef.displayName = "Videos";
export default withSystemIcon(MemoForwardRef, "SvgVideosOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=VideosOutlined.js.map