import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgItalicsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50.006 12.5c0-1.726 1.399-3.125 3.125-3.125h25a3.125 3.125 0 010 6.25H67.71l-28.645 68.75h7.815a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 110-6.25h10.414l28.646-68.75h-7.81a3.125 3.125 0 01-3.125-3.125z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgItalicsOutlined);
MemoForwardRef.displayName = "Italics";
export default withSystemIcon(MemoForwardRef, "SvgItalicsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ItalicsOutlined.js.map