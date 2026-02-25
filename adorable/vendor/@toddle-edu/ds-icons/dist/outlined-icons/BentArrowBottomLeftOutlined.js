import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBentArrowBottomLeftOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M16.92 50l19.665-19.665a3.125 3.125 0 10-4.42-4.42l-25 25a3.125 3.125 0 000 4.42l25 25a3.125 3.125 0 104.42-4.42L16.919 56.25h48.706c15.533 0 28.125-12.592 28.125-28.125v-6.25a3.125 3.125 0 10-6.25 0v6.25C87.5 40.206 77.706 50 65.625 50H16.919z" })));
});
const MemoForwardRef = React.memo(SvgBentArrowBottomLeftOutlined);
MemoForwardRef.displayName = "BentArrowBottomLeft";
export default withSystemIcon(MemoForwardRef, "SvgBentArrowBottomLeftOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BentArrowBottomLeftOutlined.js.map