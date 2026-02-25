import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHamburgerOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M6.25 18.75c0-1.726 1.4-3.125 3.125-3.125h81.25a3.125 3.125 0 110 6.25H9.375A3.125 3.125 0 016.25 18.75zM6.25 50c0-1.726 1.4-3.125 3.125-3.125h81.25a3.125 3.125 0 110 6.25H9.375A3.125 3.125 0 016.25 50zM9.375 78.125a3.125 3.125 0 100 6.25h81.25a3.125 3.125 0 100-6.25H9.375z" })));
});
const MemoForwardRef = React.memo(SvgHamburgerOutlined);
MemoForwardRef.displayName = "Hamburger";
export default withSystemIcon(MemoForwardRef, "SvgHamburgerOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HamburgerOutlined.js.map