import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgListTickOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", { clipPath: "url(#ListTickOutlined_svg__clip0_3250_612)" },
            React.createElement("path", { d: "M3 5a1 1 0 000 2h26a1 1 0 100-2H3zM29.69 22.724a1 1 0 00-1.38-1.448l-5.61 5.343-2.01-1.915a1 1 0 00-1.38 1.449l2.7 2.571a1 1 0 001.38 0l6.3-6zM2 16a1 1 0 011-1h26a1 1 0 110 2H3a1 1 0 01-1-1zM3 25a1 1 0 100 2h12a1 1 0 100-2H3z" })),
        React.createElement("defs", null,
            React.createElement("clipPath", { id: "ListTickOutlined_svg__clip0_3250_612" },
                React.createElement("path", { d: "M0 0h32v32H0z" })))));
});
const MemoForwardRef = React.memo(SvgListTickOutlined);
MemoForwardRef.displayName = "ListTick";
export default withSystemIcon(MemoForwardRef, "SvgListTickOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ListTickOutlined.js.map