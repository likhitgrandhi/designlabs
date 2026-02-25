import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHeartLikeOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M31.886 18.75c-10.7 0-19.386 8.696-19.386 19.439 0 4.84 1.76 9.259 4.676 12.661l.037.044 1.015 1.276a138.945 138.945 0 0030.955 28.644c.898.607 2.08.578 2.948-.072l2.114-1.582a143.775 143.775 0 0025.742-24.816l2.605-3.227.045-.052A19.384 19.384 0 0087.5 38.19c0-10.743-8.686-19.439-19.386-19.439-6.39 0-12.062 3.098-15.599 7.895L50 30.055l-2.515-3.41c-3.538-4.797-9.208-7.895-15.6-7.895zM6.25 38.189c0-14.18 11.47-25.689 25.636-25.689 7.075 0 13.48 2.874 18.114 7.511 4.635-4.637 11.039-7.511 18.114-7.511 14.165 0 25.636 11.508 25.636 25.689 0 6.495-2.41 12.436-6.38 16.959l-2.52 3.121a150.029 150.029 0 01-26.86 25.895l-2.115 1.582a8.792 8.792 0 01-10.192.246A145.194 145.194 0 0113.337 56.06l-.945-1.188A25.63 25.63 0 016.25 38.19z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgHeartLikeOutlined);
MemoForwardRef.displayName = "HeartLike";
export default withSystemIcon(MemoForwardRef, "SvgHeartLikeOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HeartLikeOutlined.js.map