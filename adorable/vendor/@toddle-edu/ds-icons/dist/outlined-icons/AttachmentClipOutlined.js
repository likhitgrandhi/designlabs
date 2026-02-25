import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgAttachmentClipOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M19.666 50.647a3.125 3.125 0 010-4.42L49.353 16.54c8.987-8.987 23.558-8.987 32.545 0 8.987 8.987 8.987 23.558 0 32.545l-37.5 37.5c-6.399 6.398-16.772 6.398-23.17 0-6.398-6.398-6.398-16.772 0-23.17l35.938-35.937c3.809-3.81 9.985-3.81 13.794 0 3.81 3.809 3.81 9.985 0 13.794L44.398 67.835a3.125 3.125 0 11-4.42-4.42l26.563-26.562a3.504 3.504 0 00-4.956-4.956L25.648 67.835c-3.958 3.957-3.958 10.373 0 14.33 3.957 3.957 10.373 3.957 14.33 0l37.5-37.5c6.546-6.546 6.546-17.16 0-23.705-6.546-6.546-17.16-6.546-23.705 0L24.085 50.647a3.125 3.125 0 01-4.42 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgAttachmentClipOutlined);
MemoForwardRef.displayName = "AttachmentClip";
export default withSystemIcon(MemoForwardRef, "SvgAttachmentClipOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=AttachmentClipOutlined.js.map