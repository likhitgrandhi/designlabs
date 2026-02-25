import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLogoutOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M53.125 9.375a3.125 3.125 0 10-6.25 0v37.5a3.125 3.125 0 106.25 0v-37.5z" }),
        React.createElement("path", { d: "M23.483 23.483a3.125 3.125 0 00-4.419-4.42C1.98 36.15 1.98 63.85 19.064 80.937c17.086 17.085 44.787 17.085 61.872 0 17.085-17.086 17.085-44.787 0-61.872a3.125 3.125 0 00-4.42 4.42c14.645 14.644 14.645 38.388 0 53.032-14.644 14.645-38.388 14.645-53.033 0-14.644-14.644-14.644-38.388 0-53.033z" })));
});
const MemoForwardRef = React.memo(SvgLogoutOutlined);
MemoForwardRef.displayName = "Logout";
export default withSystemIcon(MemoForwardRef, "SvgLogoutOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LogoutOutlined.js.map