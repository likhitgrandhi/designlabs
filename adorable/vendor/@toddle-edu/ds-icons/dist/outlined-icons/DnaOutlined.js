import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDnaOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M24 29c0-3.625-1.708-7.038-4.61-9.21L16 17.248l-3.39 2.54A11.508 11.508 0 008 29a1 1 0 11-2 0c0-4.255 2.005-8.26 5.41-10.811L14.331 16l-2.92-2.188A13.508 13.508 0 016 3a1 1 0 012 0c0 3.625 1.708 7.038 4.61 9.21L16 14.75l3.39-2.54A11.508 11.508 0 0024 3a1 1 0 112 0c0 4.255-2.005 8.26-5.41 10.812L17.668 16l2.922 2.189A13.508 13.508 0 0126 29a1 1 0 11-2 0z" }),
        React.createElement("path", { d: "M24.5 25a1 1 0 110 2h-17a1 1 0 110-2h17zM22 20a1 1 0 110 2H10a1 1 0 110-2h12zm0-10a1 1 0 110 2H10a1 1 0 110-2h12zm2.5-5a1 1 0 110 2h-17a1 1 0 010-2h17z" })));
});
const MemoForwardRef = React.memo(SvgDnaOutlined);
MemoForwardRef.displayName = "Dna";
export default withSystemIcon(MemoForwardRef, "SvgDnaOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DnaOutlined.js.map