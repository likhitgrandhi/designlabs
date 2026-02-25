import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTextASmallOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M31.8 70.22a3.125 3.125 0 01-1.511-4.153l16.85-36.138a3.126 3.126 0 012.842-1.805 3.125 3.125 0 012.84 1.805l16.852 36.138a3.125 3.125 0 11-5.664 2.641L60.87 61.98h-21.78l-3.138 6.728A3.125 3.125 0 0131.8 70.22zm26.157-14.49L49.98 38.626 42.005 55.73h15.952z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTextASmallOutlined);
MemoForwardRef.displayName = "TextASmall";
export default withSystemIcon(MemoForwardRef, "SvgTextASmallOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TextASmallOutlined.js.map