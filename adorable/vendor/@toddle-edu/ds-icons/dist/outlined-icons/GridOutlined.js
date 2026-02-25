import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgGridOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M15.625 9.375a6.25 6.25 0 00-6.25 6.25V37.5a6.25 6.25 0 006.25 6.25H37.5a6.25 6.25 0 006.25-6.25V15.625a6.25 6.25 0 00-6.25-6.25H15.625zm0 6.25H37.5V37.5H15.625V15.625zM15.625 56.25a6.25 6.25 0 00-6.25 6.25v21.875a6.25 6.25 0 006.25 6.25H37.5a6.25 6.25 0 006.25-6.25V62.5a6.25 6.25 0 00-6.25-6.25H15.625zm0 6.25H37.5v21.875H15.625V62.5zM56.25 15.625a6.25 6.25 0 016.25-6.25h21.875a6.25 6.25 0 016.25 6.25V37.5a6.25 6.25 0 01-6.25 6.25H62.5a6.25 6.25 0 01-6.25-6.25V15.625zm28.125 0H62.5V37.5h21.875V15.625zM62.5 56.25a6.25 6.25 0 00-6.25 6.25v21.875a6.25 6.25 0 006.25 6.25h21.875a6.25 6.25 0 006.25-6.25V62.5a6.25 6.25 0 00-6.25-6.25H62.5zm0 6.25h21.875v21.875H62.5V62.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgGridOutlined);
MemoForwardRef.displayName = "Grid";
export default withSystemIcon(MemoForwardRef, "SvgGridOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=GridOutlined.js.map