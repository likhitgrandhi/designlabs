import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgMicrophoneFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M10 9a6 6 0 0112 0v6a6 6 0 01-12 0V9z" }),
        React.createElement("path", { d: "M15 25.955C9.393 25.45 5 20.738 5 15v-2a1 1 0 112 0v2a9 9 0 1018 0v-2a1 1 0 112 0v2c0 5.738-4.393 10.45-10 10.955V28h4a1 1 0 110 2H11a1 1 0 110-2h4v-2.045z" })));
});
const MemoForwardRef = React.memo(SvgMicrophoneFilled);
MemoForwardRef.displayName = "Microphone";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=MicrophoneFilled.js.map