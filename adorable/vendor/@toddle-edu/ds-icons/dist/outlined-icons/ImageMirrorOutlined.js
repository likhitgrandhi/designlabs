import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgImageMirrorOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M3 22.334V9.667a4 4 0 014-4h5a1 1 0 110 2H7a2 2 0 00-2 2v12.667a2 2 0 002 2h5l.102.005a1 1 0 010 1.989l-.102.006H7a4 4 0 01-4-4zM26.936 24.836a1 1 0 00-1.177-.643l-.098.03-.157.046c-.16.042-.329.065-.504.065h-1.071l-.103.005a1 1 0 000 1.989l.103.006H25c.346 0 .683-.045 1.005-.128l.316-.096.095-.039a1 1 0 00.52-1.235zM20 24.334a1 1 0 100 2h1.071a1 1 0 000-2H20zm9-2v-1.358a1 1 0 00-2 0v1.358c0 .174-.022.343-.064.503l-.047.157-.03.098a1 1 0 001.878.658l.04-.095.095-.317c.084-.321.128-.658.128-1.004zm0-4.977v-2.714a1 1 0 10-2 0v2.714a1 1 0 102 0zm0-6.333V9.667c0-.462-.078-.907-.224-1.322l-.039-.094a1 1 0 00-1.848.755l.047.157c.042.16.064.329.064.504v1.357a1 1 0 002 0zm-5.071-5.357l-.103.005a1 1 0 000 1.99l.103.005H25c.233 0 .456.04.661.111l.098.03a1 1 0 00.562-1.918l-.316-.095A4.004 4.004 0 0025 5.667h-1.071zm-3.929 0a1 1 0 100 2h1.071a1 1 0 100-2H20zM15 28V4a1 1 0 112 0v24a1 1 0 11-2 0z" })));
});
const MemoForwardRef = React.memo(SvgImageMirrorOutlined);
MemoForwardRef.displayName = "ImageMirror";
export default withSystemIcon(MemoForwardRef, "SvgImageMirrorOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ImageMirrorOutlined.js.map