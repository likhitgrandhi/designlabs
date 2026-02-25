import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTextANormalOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M14.305 88.97a3.125 3.125 0 01-1.511-4.153L47.13 11.179a3.125 3.125 0 012.852-1.805 3.125 3.125 0 012.852 1.805l34.337 73.638a3.125 3.125 0 11-5.664 2.641l-7.267-15.583H25.725l-7.267 15.583a3.125 3.125 0 01-4.153 1.512zm57.022-23.345L49.983 19.853 28.639 65.625h42.688z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTextANormalOutlined);
MemoForwardRef.displayName = "TextANormal";
export default withSystemIcon(MemoForwardRef, "SvgTextANormalOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TextANormalOutlined.js.map