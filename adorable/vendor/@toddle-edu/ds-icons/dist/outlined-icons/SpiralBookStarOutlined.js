import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSpiralBookStarOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M7 17H3a1 1 0 110-2h4a1 1 0 110 2zM7 23H3a1 1 0 110-2h4a1 1 0 110 2zM7 11H3a1 1 0 110-2h4a1 1 0 010 2z" }),
        React.createElement("path", { d: "M26 8a3 3 0 00-3-3H9a3 3 0 00-3 3v16a3 3 0 003 3h14a3 3 0 003-3V8zm2 16a5 5 0 01-5 5H9a5 5 0 01-5-5V8a5 5 0 015-5h14a5 5 0 015 5v16z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M16 11c.287 0 .555.141.717.378l1.357 1.98 2.303.679a.869.869 0 01.443 1.363l-1.464 1.903.066 2.4a.869.869 0 01-1.16.842L16 19.741l-2.262.804a.869.869 0 01-1.16-.842l.066-2.4L11.18 15.4a.87.87 0 01.443-1.363l2.303-.679 1.357-1.98A.869.869 0 0116 11zm0 2.405l-.815 1.19a.869.869 0 01-.471.342l-1.384.408.88 1.143a.869.869 0 01.18.554l-.04 1.442L15.71 18a.87.87 0 01.582 0l1.359.484-.04-1.442a.869.869 0 01.18-.554l.88-1.143-1.384-.408a.869.869 0 01-.47-.342L16 13.405z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSpiralBookStarOutlined);
MemoForwardRef.displayName = "SpiralBookStar";
export default withSystemIcon(MemoForwardRef, "SvgSpiralBookStarOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SpiralBookStarOutlined.js.map