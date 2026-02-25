import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgWeightOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M53.125 9.375a3.125 3.125 0 10-6.25 0v13.118L21.197 28.2a3.122 3.122 0 00-2.227 1.898 3.61 3.61 0 00-.224.404L8.062 52.986a14.473 14.473 0 00-1.812 7.016C6.25 68.435 13.4 75 21.875 75 30.351 75 37.5 68.435 37.5 60.002c0-2.535-.658-4.926-1.813-7.018l-9.323-19.53 20.51-4.558V87.5H43.75a3.125 3.125 0 100 6.25h12.5a3.125 3.125 0 100-6.25h-3.125V27.507l19.403-4.312-8.216 17.291a14.473 14.473 0 00-1.812 7.016c0 8.433 7.15 14.998 15.625 14.998 8.476 0 15.625-6.565 15.625-14.998 0-2.535-.658-4.926-1.813-7.018L81.203 17.996a3.678 3.678 0 00-.1-.194 3.125 3.125 0 00-3.656-2.103l-24.322 5.405V9.375zm24.981 16.643l-8.238 17.339-.053.093a8.227 8.227 0 00-1.065 4.052c0 4.682 4.044 8.748 9.375 8.748s9.375-4.066 9.375-8.748a8.227 8.227 0 00-1.065-4.052l-.051-.091-8.278-17.341zm-56.25 12.5l-8.239 17.339-.052.093a8.227 8.227 0 00-1.065 4.052c0 4.682 4.044 8.748 9.375 8.748s9.375-4.066 9.375-8.748a8.227 8.227 0 00-1.065-4.052l-.051-.091-8.278-17.341z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgWeightOutlined);
MemoForwardRef.displayName = "Weight";
export default withSystemIcon(MemoForwardRef, "SvgWeightOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=WeightOutlined.js.map