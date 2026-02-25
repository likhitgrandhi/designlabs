import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgEnvelopeFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M14.207 17.52c1.051.9 2.534.9 3.586 0l10.89-9.317c.52-.444 1.317-.22 1.317.463v14.668l-.005.188C29.905 25.459 28.43 27 26.621 27H5.379c-1.808 0-3.284-1.541-3.374-3.478L2 23.334V8.666c0-.684.798-.908 1.318-.463l10.889 9.317zM26.62 5c.28 0 .553.037.814.108.617.166.65.94.164 1.355l-11.001 9.412c-.35.3-.845.3-1.196 0L4.401 6.462c-.486-.415-.453-1.19.165-1.355.26-.07.533-.107.813-.107h21.242z" })));
});
const MemoForwardRef = React.memo(SvgEnvelopeFilled);
MemoForwardRef.displayName = "Envelope";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=EnvelopeFilled.js.map