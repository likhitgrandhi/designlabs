import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgEnvelopeDotFilledOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M15.625 12.5a9.375 9.375 0 00-9.375 9.375v50c0 8.63 6.996 15.625 15.625 15.625H56.25a3.125 3.125 0 100-6.25H21.875a9.375 9.375 0 01-9.375-9.375v-50c0 .8.305 1.6.915 2.21L43.371 54.04a9.375 9.375 0 0013.258 0l29.956-29.955c.61-.61.914-1.408.915-2.207V50a3.125 3.125 0 106.25 0V21.875a9.375 9.375 0 00-9.375-9.375h-68.75zm-2.888 8.179zm.678-1.014l-.006.007.013-.013-.007.006zm70.96-.915c-.8 0-1.6.305-2.21.915L52.21 49.621a3.125 3.125 0 01-4.42 0L17.835 19.665a3.115 3.115 0 00-2.21-.915h68.75z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M78.125 87.5c8.63 0 15.625-6.996 15.625-15.625 0-8.63-6.996-15.625-15.625-15.625-8.63 0-15.625 6.996-15.625 15.625 0 8.63 6.996 15.625 15.625 15.625z" })));
});
const MemoForwardRef = React.memo(SvgEnvelopeDotFilledOutlined);
MemoForwardRef.displayName = "EnvelopeDotFilled";
export default withSystemIcon(MemoForwardRef, "SvgEnvelopeDotFilledOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=EnvelopeDotFilledOutlined.js.map