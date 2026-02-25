import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgEnvelopeChevronRightOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 21.875a9.375 9.375 0 019.375-9.375h68.75a9.375 9.375 0 019.375 9.375V56.25a3.125 3.125 0 11-6.25 0V21.878c0 .799-.306 1.597-.915 2.207L56.629 54.04a9.375 9.375 0 01-13.258 0L13.415 24.085a3.129 3.129 0 01-.915-2.209v49.999a9.375 9.375 0 009.375 9.375H62.5a3.125 3.125 0 110 6.25H21.875c-8.63 0-15.625-6.996-15.625-15.625v-50zm7.159-2.203l.006-.007.007-.006a3.115 3.115 0 012.204-.909c.8 0 1.599.305 2.209.915L47.79 49.621a3.125 3.125 0 004.42 0l29.955-29.956a3.129 3.129 0 012.209-.915H15.626c-.86 0-1.64.347-2.204.909l-.013.013z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M72.79 63.415a3.125 3.125 0 014.42 0L92.835 79.04a3.125 3.125 0 010 4.42L77.21 99.085a3.125 3.125 0 01-4.42-4.42L86.206 81.25 72.79 67.835a3.125 3.125 0 010-4.42z" })));
});
const MemoForwardRef = React.memo(SvgEnvelopeChevronRightOutlined);
MemoForwardRef.displayName = "EnvelopeChevronRight";
export default withSystemIcon(MemoForwardRef, "SvgEnvelopeChevronRightOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=EnvelopeChevronRightOutlined.js.map