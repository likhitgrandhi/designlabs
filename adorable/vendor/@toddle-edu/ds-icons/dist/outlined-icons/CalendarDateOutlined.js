import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCalendarDateOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M45.147 54.67c-1.056.79-1.397 1.546-1.397 2.301 0 1.443 1.056 2.507 2.418 2.507.511 0 1.158-.172 1.771-.652l2.589-2.027v14.973c0 2.782 1.941 3.228 2.861 3.228.92 0 2.861-.446 2.861-3.228v-17.72c0-3.537-2.316-4.052-3.542-4.052-.681 0-1.533.24-2.623 1.03l-4.938 3.64z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M34.375 9.375a3.125 3.125 0 10-6.25 0V12.5H25c-8.63 0-15.625 6.996-15.625 15.625v50c0 8.63 6.996 15.625 15.625 15.625h50c8.63 0 15.625-6.996 15.625-15.625v-50c0-8.63-6.996-15.625-15.625-15.625h-3.125V9.375a3.125 3.125 0 10-6.25 0V12.5h-31.25V9.375zm31.25 12.5V18.75h-31.25v3.125a3.125 3.125 0 11-6.25 0V18.75H25a9.375 9.375 0 00-9.375 9.375v3.125h68.75v-3.125A9.375 9.375 0 0075 18.75h-3.125v3.125a3.125 3.125 0 11-6.25 0zM84.375 37.5h-68.75v40.625A9.375 9.375 0 0025 87.5h50a9.375 9.375 0 009.375-9.375V37.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCalendarDateOutlined);
MemoForwardRef.displayName = "CalendarDate";
export default withSystemIcon(MemoForwardRef, "SvgCalendarDateOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CalendarDateOutlined.js.map