import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgEnvelopeClockOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M15.625 12.5a9.375 9.375 0 00-9.375 9.375v50c0 8.63 6.996 15.625 15.625 15.625h31.25a3.125 3.125 0 100-6.25h-31.25a9.375 9.375 0 01-9.375-9.375V23.169L43.37 54.04a9.375 9.375 0 0013.26 0L87.5 23.17v23.705a3.125 3.125 0 106.25 0v-25a9.375 9.375 0 00-9.375-9.375h-68.75zm67.456 6.25H16.919L47.79 49.62a3.125 3.125 0 004.42 0l30.87-30.87z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M78.125 64.063a3.125 3.125 0 10-6.25 0v6.16c0 .814.317 1.595.884 2.179l3.125 3.214a3.125 3.125 0 004.482-4.357l-2.241-2.305v-4.891z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M56.25 68.75C56.25 58.395 64.645 50 75 50s18.75 8.395 18.75 18.75S85.355 87.5 75 87.5s-18.75-8.395-18.75-18.75zM75 56.25c-6.904 0-12.5 5.596-12.5 12.5s5.596 12.5 12.5 12.5 12.5-5.596 12.5-12.5-5.596-12.5-12.5-12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgEnvelopeClockOutlined);
MemoForwardRef.displayName = "EnvelopeClock";
export default withSystemIcon(MemoForwardRef, "SvgEnvelopeClockOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=EnvelopeClockOutlined.js.map