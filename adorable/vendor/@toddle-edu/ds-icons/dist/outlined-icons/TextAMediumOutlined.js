import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTextAMediumOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M24.699 77.832a3.125 3.125 0 01-1.512-4.153l23.95-51.362a3.126 3.126 0 012.845-1.805 3.126 3.126 0 012.845 1.805l23.95 51.362a3.125 3.125 0 11-5.664 2.642l-4.814-10.324H33.665l-4.813 10.324a3.125 3.125 0 01-4.153 1.511zm38.686-18.085L49.982 31.006 36.58 59.747h26.805z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTextAMediumOutlined);
MemoForwardRef.displayName = "TextAMedium";
export default withSystemIcon(MemoForwardRef, "SvgTextAMediumOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TextAMediumOutlined.js.map