import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgShareOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 3.125a3.116 3.116 0 012.189.895l.023.023L64.71 16.54a3.125 3.125 0 11-4.42 4.42l-7.165-7.166v39.331a3.125 3.125 0 11-6.25 0v-39.33L39.71 20.96a3.125 3.125 0 11-4.42-4.42l12.5-12.5A3.115 3.115 0 0150 3.125z" }),
        React.createElement("path", { d: "M18.75 40.625a9.375 9.375 0 019.375-9.375H30A3.125 3.125 0 1030 25h-1.875C19.495 25 12.5 31.996 12.5 40.625v37.5c0 8.63 6.996 15.625 15.625 15.625h43.75c8.63 0 15.625-6.996 15.625-15.625v-37.5C87.5 31.995 80.504 25 71.875 25H70a3.125 3.125 0 100 6.25h1.875a9.375 9.375 0 019.375 9.375v37.5a9.375 9.375 0 01-9.375 9.375h-43.75a9.375 9.375 0 01-9.375-9.375v-37.5z" })));
});
const MemoForwardRef = React.memo(SvgShareOutlined);
MemoForwardRef.displayName = "Share";
export default withSystemIcon(MemoForwardRef, "SvgShareOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ShareOutlined.js.map