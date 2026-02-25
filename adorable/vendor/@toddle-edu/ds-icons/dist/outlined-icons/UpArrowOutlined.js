import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUpArrowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M51.28 9.648A3.114 3.114 0 0050 9.375a3.114 3.114 0 00-2.222.928L22.79 35.29a3.125 3.125 0 104.42 4.42l19.665-19.666V87.5a3.125 3.125 0 106.25 0V20.044L72.79 39.71a3.125 3.125 0 104.42-4.42L52.223 10.303a3.115 3.115 0 00-.944-.655z" })));
});
const MemoForwardRef = React.memo(SvgUpArrowOutlined);
MemoForwardRef.displayName = "UpArrow";
export default withSystemIcon(MemoForwardRef, "SvgUpArrowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UpArrowOutlined.js.map