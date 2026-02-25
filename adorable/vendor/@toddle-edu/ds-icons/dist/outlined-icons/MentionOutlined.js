import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgMentionOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 12.5c-20.71 0-37.5 16.79-37.5 37.5S29.29 87.5 50 87.5h25a3.125 3.125 0 110 6.25H50C25.837 93.75 6.25 74.162 6.25 50 6.25 25.837 25.837 6.25 50 6.25c24.162 0 43.75 19.587 43.75 43.75v4.687c0 7.767-6.296 14.063-14.063 14.063a14.05 14.05 0 01-11.713-6.279c-3.95 5.684-10.528 9.404-17.974 9.404-12.081 0-21.875-9.794-21.875-21.875S37.919 28.125 50 28.125a21.81 21.81 0 0115.625 6.566v-.316a3.125 3.125 0 116.25 0v20.313a7.812 7.812 0 1015.625 0V50c0-20.71-16.79-37.5-37.5-37.5zM65.625 50c0-8.63-6.996-15.625-15.625-15.625-8.63 0-15.625 6.996-15.625 15.625 0 8.63 6.996 15.625 15.625 15.625 8.63 0 15.625-6.996 15.625-15.625z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgMentionOutlined);
MemoForwardRef.displayName = "Mention";
export default withSystemIcon(MemoForwardRef, "SvgMentionOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=MentionOutlined.js.map