import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCloseOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M24.085 19.665a3.125 3.125 0 10-4.42 4.42L45.581 50 19.665 75.915a3.125 3.125 0 104.42 4.42L50 54.419l25.915 25.916a3.125 3.125 0 104.42-4.42L54.419 50l25.916-25.915a3.125 3.125 0 10-4.42-4.42L50 45.581 24.085 19.665z" })));
});
const MemoForwardRef = React.memo(SvgCloseOutlined);
MemoForwardRef.displayName = "Close";
export default withSystemIcon(MemoForwardRef, "SvgCloseOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CloseOutlined.js.map