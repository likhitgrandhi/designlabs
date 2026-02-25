import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgClockRecentsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M26.406 25c13.471-12.727 34.712-12.496 47.9.694C81.02 32.406 84.376 41.197 84.376 50c0 8.802-3.356 17.594-10.068 24.307-13.425 13.424-35.19 13.424-48.614 0C18.98 67.594 15.625 58.802 15.625 50a3.125 3.125 0 10-6.25 0c0 10.392 3.967 20.794 11.899 28.727 15.865 15.864 41.587 15.864 57.452 0C86.658 70.793 90.625 60.392 90.625 50s-3.967-20.794-11.899-28.726C63.06 5.608 37.782 5.411 21.875 20.684v-5.059a3.125 3.125 0 00-6.25 0v12.5c0 1.726 1.4 3.125 3.125 3.125h12.5a3.125 3.125 0 000-6.25h-4.844z" }),
        React.createElement("path", { d: "M53.125 31.25a3.125 3.125 0 00-6.25 0V50c0 .83.33 1.624.915 2.21l12.5 12.5a3.125 3.125 0 004.42-4.42L53.125 48.707V31.25z" })));
});
const MemoForwardRef = React.memo(SvgClockRecentsOutlined);
MemoForwardRef.displayName = "ClockRecents";
export default withSystemIcon(MemoForwardRef, "SvgClockRecentsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ClockRecentsOutlined.js.map