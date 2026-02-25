import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgEnvelopeDotOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 21.875a9.375 9.375 0 019.375-9.375h68.75a9.375 9.375 0 019.375 9.375V50a3.125 3.125 0 11-6.25 0V21.875c0-1.726-1.4-3.125-3.125-3.125h-68.75a3.125 3.125 0 00-3.125 3.125v50a9.375 9.375 0 009.375 9.375H56.25a3.125 3.125 0 110 6.25H21.875c-8.63 0-15.625-6.996-15.625-15.625v-50z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M13.415 19.665a3.125 3.125 0 014.42 0L47.79 49.621a3.125 3.125 0 004.42 0l29.955-29.956a3.125 3.125 0 114.42 4.42L56.629 54.04a9.375 9.375 0 01-13.258 0L13.415 24.085a3.125 3.125 0 010-4.42zM78.125 81.25a9.375 9.375 0 100-18.75 9.375 9.375 0 100 18.75zm0 6.25c8.63 0 15.625-6.996 15.625-15.625 0-8.63-6.996-15.625-15.625-15.625-8.63 0-15.625 6.996-15.625 15.625 0 8.63 6.996 15.625 15.625 15.625z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgEnvelopeDotOutlined);
MemoForwardRef.displayName = "EnvelopeDot";
export default withSystemIcon(MemoForwardRef, "SvgEnvelopeDotOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=EnvelopeDotOutlined.js.map