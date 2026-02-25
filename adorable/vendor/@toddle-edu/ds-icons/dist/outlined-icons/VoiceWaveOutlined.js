import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgVoiceWaveOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 6.25c1.726 0 3.125 1.4 3.125 3.125v81.25a3.125 3.125 0 11-6.25 0V9.375c0-1.726 1.4-3.125 3.125-3.125zM32.813 21.875c1.725 0 3.124 1.4 3.124 3.125v50a3.125 3.125 0 11-6.25 0V25c0-1.726 1.4-3.125 3.125-3.125zM18.75 40.625a3.125 3.125 0 10-6.25 0v18.75a3.125 3.125 0 106.25 0v-18.75zM84.375 37.5c1.726 0 3.125 1.4 3.125 3.125v18.75a3.125 3.125 0 11-6.25 0v-18.75c0-1.726 1.4-3.125 3.125-3.125zM70.313 25a3.125 3.125 0 10-6.25 0v50a3.125 3.125 0 106.25 0V25z" })));
});
const MemoForwardRef = React.memo(SvgVoiceWaveOutlined);
MemoForwardRef.displayName = "VoiceWave";
export default withSystemIcon(MemoForwardRef, "SvgVoiceWaveOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=VoiceWaveOutlined.js.map