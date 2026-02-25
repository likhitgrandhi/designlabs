import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCollapseArrowsTwoOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M66.92 37.5l19.665-19.665a3.125 3.125 0 10-4.42-4.42L62.5 33.081V15.625a3.125 3.125 0 10-6.25 0v25.009a3.116 3.116 0 00.936 2.221 3.115 3.115 0 002.18.895h25.009a3.125 3.125 0 100-6.25H66.919zM37.5 84.375V66.919L17.835 86.585a3.125 3.125 0 11-4.42-4.42L33.081 62.5H15.625a3.125 3.125 0 110-6.25h25c1.726 0 3.125 1.4 3.125 3.125v25a3.125 3.125 0 11-6.25 0z" })));
});
const MemoForwardRef = React.memo(SvgCollapseArrowsTwoOutlined);
MemoForwardRef.displayName = "CollapseArrowsTwo";
export default withSystemIcon(MemoForwardRef, "SvgCollapseArrowsTwoOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CollapseArrowsTwoOutlined.js.map