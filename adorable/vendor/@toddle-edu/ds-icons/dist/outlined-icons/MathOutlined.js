import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgMathOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M8 14V4a1 1 0 012 0v10a1 1 0 11-2 0z" }),
        React.createElement("path", { d: "M14 10H4a1 1 0 010-2h10a1 1 0 110 2zM5.292 26.364l7.071-7.071a1 1 0 011.414 1.414l-7.07 7.071a1 1 0 01-1.415-1.414z" }),
        React.createElement("path", { d: "M12.364 27.778l-7.071-7.07a1 1 0 111.414-1.415l7.071 7.071a1 1 0 01-1.414 1.414zM28 10h-8a1 1 0 110-2h8a1 1 0 110 2zM28 24h-8a1 1 0 110-2h8a1 1 0 110 2zM25 19a1 1 0 11-2 0 1 1 0 012 0zM25 27a1 1 0 11-2 0 1 1 0 012 0z" })));
});
const MemoForwardRef = React.memo(SvgMathOutlined);
MemoForwardRef.displayName = "Math";
export default withSystemIcon(MemoForwardRef, "SvgMathOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=MathOutlined.js.map