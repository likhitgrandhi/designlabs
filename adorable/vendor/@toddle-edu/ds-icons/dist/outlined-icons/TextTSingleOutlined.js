import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTextTSingleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M84.375 18.75c0 1.726-1.4 3.125-3.125 3.125H53.125V81.25a3.125 3.125 0 11-6.25 0V21.875H18.75a3.125 3.125 0 110-6.25h62.5c1.726 0 3.125 1.4 3.125 3.125z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTextTSingleOutlined);
MemoForwardRef.displayName = "TextTSingle";
export default withSystemIcon(MemoForwardRef, "SvgTextTSingleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TextTSingleOutlined.js.map