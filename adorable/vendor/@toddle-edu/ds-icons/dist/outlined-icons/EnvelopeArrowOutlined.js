import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgEnvelopeArrowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M18.75 18.75a9.375 9.375 0 00-9.375 9.375v43.75a9.375 9.375 0 009.375 9.375H37.5a3.125 3.125 0 100-6.25H18.75a3.125 3.125 0 01-3.125-3.125V29.419l27.746 27.746a9.375 9.375 0 0013.258 0L84.375 29.42V56.25a3.125 3.125 0 106.25 0V28.125a9.375 9.375 0 00-9.375-9.375h-62.5zM79.956 25H20.044L47.79 52.746a3.125 3.125 0 004.42 0L79.956 25z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M56.25 75a3.125 3.125 0 100 6.25h23.706l-7.166 7.165a3.125 3.125 0 104.42 4.42l12.5-12.5.046-.048a3.114 3.114 0 00.865-2.323 3.114 3.114 0 00-.865-2.001l-.046-.048-12.5-12.5a3.125 3.125 0 10-4.42 4.42L79.956 75H56.25z" })));
});
const MemoForwardRef = React.memo(SvgEnvelopeArrowOutlined);
MemoForwardRef.displayName = "EnvelopeArrow";
export default withSystemIcon(MemoForwardRef, "SvgEnvelopeArrowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=EnvelopeArrowOutlined.js.map