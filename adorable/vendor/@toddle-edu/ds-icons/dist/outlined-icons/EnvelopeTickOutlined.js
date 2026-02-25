import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgEnvelopeTickOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 21.875a9.375 9.375 0 019.375-9.375h68.75a9.375 9.375 0 019.375 9.375V50a3.125 3.125 0 11-6.25 0V23.17L56.63 54.04a9.375 9.375 0 01-13.26 0L12.5 23.17v48.705a9.375 9.375 0 009.375 9.375h31.25a3.125 3.125 0 110 6.25h-31.25c-8.63 0-15.625-6.996-15.625-15.625v-50zm10.67-3.125h66.16L52.21 49.62a3.125 3.125 0 01-4.42 0L16.92 18.75z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M92.835 64.71a3.125 3.125 0 10-4.42-4.42L68.75 79.956l-7.165-7.166a3.125 3.125 0 10-4.42 4.42l9.375 9.375a3.125 3.125 0 004.42 0L92.835 64.71z" })));
});
const MemoForwardRef = React.memo(SvgEnvelopeTickOutlined);
MemoForwardRef.displayName = "EnvelopeTick";
export default withSystemIcon(MemoForwardRef, "SvgEnvelopeTickOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=EnvelopeTickOutlined.js.map