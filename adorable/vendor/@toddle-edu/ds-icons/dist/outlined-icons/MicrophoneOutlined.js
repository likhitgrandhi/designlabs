import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgMicrophoneOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M28.125 28.125C28.125 16.044 37.919 6.25 50 6.25s21.875 9.794 21.875 21.875v18.75c0 12.081-9.794 21.875-21.875 21.875s-21.875-9.794-21.875-21.875v-18.75zM50 12.5c-8.63 0-15.625 6.996-15.625 15.625v18.75c0 8.63 6.996 15.625 15.625 15.625 8.63 0 15.625-6.996 15.625-15.625v-18.75c0-8.63-6.996-15.625-15.625-15.625z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M50 75c15.533 0 28.125-12.592 28.125-28.125v-6.25a3.125 3.125 0 116.25 0v6.25c0 17.931-13.73 32.656-31.25 34.235v6.39h12.5a3.125 3.125 0 110 6.25h-31.25a3.125 3.125 0 110-6.25h12.5v-6.39c-17.52-1.579-31.25-16.304-31.25-34.235v-6.25a3.125 3.125 0 116.25 0v6.25C21.875 62.408 34.467 75 50 75z" })));
});
const MemoForwardRef = React.memo(SvgMicrophoneOutlined);
MemoForwardRef.displayName = "Microphone";
export default withSystemIcon(MemoForwardRef, "SvgMicrophoneOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=MicrophoneOutlined.js.map