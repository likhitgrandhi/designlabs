import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPaperClipOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9.429 8a1 1 0 011-1H21a9 9 0 110 18H9a7 7 0 110-14h11.357a5 5 0 110 10H10.43a1 1 0 110-2h9.928a3 3 0 100-6H9a5 5 0 000 10h12a7 7 0 100-14H10.429a1 1 0 01-1-1z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPaperClipOutlined);
MemoForwardRef.displayName = "PaperClip";
export default withSystemIcon(MemoForwardRef, "SvgPaperClipOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PaperClipOutlined.js.map