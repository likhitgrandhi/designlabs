import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSendOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M5.797 3.196a1 1 0 011.095-.062l20.785 12a1 1 0 010 1.732l-20.785 12a1 1 0 01-1.474-1.092L8.15 16 5.418 4.226a1 1 0 01.379-1.03zM9.97 17l-2.084 8.982L25.177 16 7.887 6.018 9.97 15h8.206a1 1 0 110 2H9.97z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSendOutlined);
MemoForwardRef.displayName = "Send";
export default withSystemIcon(MemoForwardRef, "SvgSendOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SendOutlined.js.map