import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBroomOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M21.875 65.24V51.563a6.25 6.25 0 016.25-6.25H38.98V17.27c0-6.086 4.934-11.02 11.02-11.02 6.086 0 11.02 4.934 11.02 11.02v28.043h10.855a6.25 6.25 0 016.25 6.25V65.24l6.157 24.627a3.125 3.125 0 01-3.032 3.883h-62.5a3.125 3.125 0 01-3.032-3.883l6.157-24.627zM45.23 17.27a4.77 4.77 0 119.54 0v31.168c0 1.725 1.399 3.124 3.125 3.124h13.98V62.5h-43.75V51.562h13.98c1.726 0 3.125-1.399 3.125-3.124V17.27zM62.5 87.5v-9.375a3.125 3.125 0 10-6.25 0V87.5h-12.5v-9.375a3.125 3.125 0 10-6.25 0V87.5H22.753l4.687-18.75h45.12l4.688 18.75H62.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgBroomOutlined);
MemoForwardRef.displayName = "Broom";
export default withSystemIcon(MemoForwardRef, "SvgBroomOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BroomOutlined.js.map