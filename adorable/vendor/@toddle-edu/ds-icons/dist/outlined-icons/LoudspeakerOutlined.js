import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLoudspeakerOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M43.75 73.882l32.008 8.35c5.94 1.55 11.742-2.933 11.742-9.072V26.84c0-6.139-5.802-10.621-11.741-9.072l-59.376 15.49a9.375 9.375 0 00-7.008 9.07v15.343a9.375 9.375 0 007.009 9.072l2.366.617v10.765a9.375 9.375 0 009.375 9.375h6.25a9.375 9.375 0 009.375-9.375v-4.243zm37.5-47.042a3.125 3.125 0 00-3.914-3.024L43.75 32.578v34.845l33.586 8.761a3.125 3.125 0 003.914-3.023V26.84zM25 68.99v9.135c0 1.726 1.4 3.125 3.125 3.125h6.25c1.726 0 3.125-1.4 3.125-3.125v-5.874L25 68.991zm12.5-3.198V34.208l-19.539 5.097a3.125 3.125 0 00-2.336 3.024V57.67c0 1.422.96 2.665 2.336 3.024L37.5 65.792z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgLoudspeakerOutlined);
MemoForwardRef.displayName = "Loudspeaker";
export default withSystemIcon(MemoForwardRef, "SvgLoudspeakerOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LoudspeakerOutlined.js.map