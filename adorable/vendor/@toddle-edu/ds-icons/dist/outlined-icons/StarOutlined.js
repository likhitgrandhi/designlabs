import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgStarOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M44.163 10.27c2.13-5.36 9.545-5.36 11.674 0l8.924 22.47a.19.19 0 00.052.078l23.147 1.943c5.784.486 7.643 7.69 3.637 11.282L73.95 61.874a.218.218 0 00-.057.098.35.35 0 00-.006.18l5.391 23.67a6.481 6.481 0 01-2.377 6.644c-1.898 1.445-4.675 1.844-7.099.294L50 80.093 30.198 92.76c-2.424 1.55-5.2 1.15-7.099-.294a6.481 6.481 0 01-2.377-6.643l5.391-23.671a.35.35 0 00-.006-.18.218.218 0 00-.057-.098L8.403 46.044C4.398 42.45 6.256 35.246 12.04 34.76l23.147-1.943a.19.19 0 00.052-.079l8.924-22.469zM50 12.517a.483.483 0 00-.028.06l-8.924 22.47c-.873 2.197-2.894 3.794-5.322 3.998l-23.158 1.944a.366.366 0 00-.048.1.387.387 0 00-.012.198c.005.02.011.034.018.046.006.01.02.03.05.058l17.648 15.831c1.774 1.592 2.504 4.032 1.983 6.318l-5.391 23.67a.44.44 0 00-.013.13.209.209 0 00.06.134L46.66 74.81a6.18 6.18 0 016.678 0l19.799 12.664a.212.212 0 00.06-.134.443.443 0 00-.014-.13l-5.391-23.67c-.521-2.286.209-4.726 1.983-6.318l17.648-15.831a.242.242 0 00.05-.058.164.164 0 00.018-.046.387.387 0 00-.06-.298l-23.158-1.944c-2.428-.204-4.449-1.801-5.322-3.999l-8.924-22.469a.466.466 0 00-.028-.06z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgStarOutlined);
MemoForwardRef.displayName = "Star";
export default withSystemIcon(MemoForwardRef, "SvgStarOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=StarOutlined.js.map