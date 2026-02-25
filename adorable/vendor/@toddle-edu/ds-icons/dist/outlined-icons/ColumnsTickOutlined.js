import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgColumnsTickOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", { clipPath: "url(#ColumnsTickOutlined_svg__clip0_3250_613)" },
            React.createElement("path", { fillRule: "evenodd", d: "M3 26a3 3 0 003 3h9a1 1 0 100-2h-2V5h6v15a1 1 0 102 0V5h5a1 1 0 011 1v10a1 1 0 102 0V6a3 3 0 00-3-3H6a3 3 0 00-3 3v20zm8-21H6a1 1 0 00-1 1v20a1 1 0 001 1h5V5z", clipRule: "evenodd" }),
            React.createElement("path", { d: "M28.69 22.724a1 1 0 00-1.38-1.448l-5.61 5.343-2.01-1.914a1 1 0 10-1.38 1.448l2.7 2.571a1 1 0 001.38 0l6.3-6z" })),
        React.createElement("defs", null,
            React.createElement("clipPath", { id: "ColumnsTickOutlined_svg__clip0_3250_613" },
                React.createElement("path", { d: "M0 0h32v32H0z", transform: "rotate(-90 16 16)" })))));
});
const MemoForwardRef = React.memo(SvgColumnsTickOutlined);
MemoForwardRef.displayName = "ColumnsTick";
export default withSystemIcon(MemoForwardRef, "SvgColumnsTickOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ColumnsTickOutlined.js.map