import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBentArrowTopLeftOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M36.585 17.835a3.125 3.125 0 10-4.42-4.42l-25 25c-.61.61-.915 1.41-.915 2.21a3.116 3.116 0 00.917 2.211l24.998 24.999a3.125 3.125 0 104.42-4.42L16.919 43.75h48.706c12.081 0 21.875 9.794 21.875 21.875v6.25a3.125 3.125 0 106.25 0v-6.25c0-15.533-12.592-28.125-28.125-28.125H16.919l19.666-19.665z" })));
});
const MemoForwardRef = React.memo(SvgBentArrowTopLeftOutlined);
MemoForwardRef.displayName = "BentArrowTopLeft";
export default withSystemIcon(MemoForwardRef, "SvgBentArrowTopLeftOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BentArrowTopLeftOutlined.js.map