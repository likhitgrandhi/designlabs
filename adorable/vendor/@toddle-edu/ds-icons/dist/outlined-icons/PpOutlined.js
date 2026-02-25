import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPpOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M23.5 34.75h5.75c4.875 0 9.563.938 9.563 6.188s-4.688 6.5-9.813 6.5h-5.5V34.75zm-3.188-6.625c-3.187 0-4.687 1.5-4.687 4.688V68.5c0 3.75 2.625 4.438 3.938 4.438 1.312 0 3.937-.688 3.937-4.438V54.062h6.063c9.375 0 17.187-3.374 17.187-13.124 0-9.25-6.563-12.813-16.688-12.813h-9.75zM61.647 34.75h5.75c4.875 0 9.563.938 9.563 6.188s-4.688 6.5-9.813 6.5h-5.5V34.75zm-3.188-6.625c-3.187 0-4.687 1.5-4.687 4.688V68.5c0 3.75 2.625 4.438 3.938 4.438 1.312 0 3.937-.688 3.937-4.438V54.062h6.063c9.375 0 17.187-3.374 17.187-13.124 0-9.25-6.563-12.813-16.688-12.813h-9.75z" })));
});
const MemoForwardRef = React.memo(SvgPpOutlined);
MemoForwardRef.displayName = "Pp";
export default withSystemIcon(MemoForwardRef, "SvgPpOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PpOutlined.js.map