import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgEnvelopePlainOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M15.625 12.5a9.375 9.375 0 00-9.375 9.375v50c0 8.63 6.996 15.625 15.625 15.625h56.25c8.63 0 15.625-6.996 15.625-15.625v-50a9.375 9.375 0 00-9.375-9.375h-68.75zM12.5 23.17v48.705a9.375 9.375 0 009.375 9.375h56.25a9.375 9.375 0 009.375-9.375V23.149a9.752 9.752 0 01-.915.936L56.629 54.041a9.375 9.375 0 01-13.258 0L12.5 23.17zm70.565-4.42H16.919L47.79 49.621a3.125 3.125 0 004.42 0l29.955-29.955c.313-.335.612-.64.9-.916z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgEnvelopePlainOutlined);
MemoForwardRef.displayName = "EnvelopePlain";
export default withSystemIcon(MemoForwardRef, "SvgEnvelopePlainOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=EnvelopePlainOutlined.js.map