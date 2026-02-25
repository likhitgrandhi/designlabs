import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCancelledCloudOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M17.835 13.415a3.125 3.125 0 00-4.42 4.42l11.038 11.037a31.078 31.078 0 00-5.576 15.165C11.682 45.435 6.25 51.771 6.25 59.375 6.25 68.005 13.246 75 21.875 75h48.706l11.56 11.56a3.125 3.125 0 104.42-4.42L17.835 13.416zM64.33 68.75L28.955 33.374A24.883 24.883 0 0025 46.874C25 48.602 23.6 50 21.875 50a9.375 9.375 0 100 18.75h42.456z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M87.5 59.375a9.379 9.379 0 01-6.365 8.881l4.708 4.708c4.722-2.688 7.907-7.767 7.907-13.59 0-7.603-5.432-13.939-12.627-15.337C79.689 28.108 66.303 15.625 50 15.625a31.103 31.103 0 00-16.678 4.818l4.56 4.56A24.887 24.887 0 0150 21.875c13.807 0 25 11.193 25 25C75 48.6 76.4 50 78.125 50a9.375 9.375 0 019.375 9.375z" })));
});
const MemoForwardRef = React.memo(SvgCancelledCloudOutlined);
MemoForwardRef.displayName = "CancelledCloud";
export default withSystemIcon(MemoForwardRef, "SvgCancelledCloudOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CancelledCloudOutlined.js.map