import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgGridTickOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", { clipPath: "url(#GridTickOutlined_svg__clip0_3250_614)" },
            React.createElement("path", { fillRule: "evenodd", d: "M3 7a4 4 0 014-4h18a4 4 0 014 4v7a3 3 0 01-3 3h-9v4a1 1 0 11-2 0v-4H5v7a3 3 0 003 3h6a1 1 0 110 2H8a5 5 0 01-5-5V7zm12 8V5H7a2 2 0 00-2 2v8h10zm2-10v10h9a1 1 0 001-1V7a2 2 0 00-2-2h-8z", clipRule: "evenodd" }),
            React.createElement("path", { d: "M28.724 21.31a1 1 0 01-.034 1.414l-6.3 6a1 1 0 01-1.38 0l-2.7-2.571a1 1 0 011.38-1.449l2.01 1.915 5.61-5.343a1 1 0 011.414.034z" })),
        React.createElement("defs", null,
            React.createElement("clipPath", { id: "GridTickOutlined_svg__clip0_3250_614" },
                React.createElement("path", { d: "M0 0h32v32H0z" })))));
});
const MemoForwardRef = React.memo(SvgGridTickOutlined);
MemoForwardRef.displayName = "GridTick";
export default withSystemIcon(MemoForwardRef, "SvgGridTickOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=GridTickOutlined.js.map