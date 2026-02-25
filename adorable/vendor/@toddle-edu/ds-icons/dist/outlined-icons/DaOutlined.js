import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDaOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M21.938 72.938c11.562 0 24.437-6.626 24.437-22.126 0-16.624-12.875-22.124-24.438-22.124h-11c-3.187 0-4.687 1.5-4.687 4.687V68.25c0 3.188 1.5 4.688 4.688 4.688h11zm-7.813-37.5h6.563c8.125 0 17.25 2.687 17.25 15.374 0 11.938-9.126 15.25-17.25 15.25h-6.563V35.439zM82.891 70.438c1.063 2.562 2.688 3.062 4 3.062 2.125 0 4.063-1.5 4.063-4.063 0-.5-.063-1.25-.5-2.25L74.64 31.876c-1.5-3.313-3.437-3.75-4.937-3.75-1.5 0-3.375.438-4.875 3.75L48.89 67.313c-.437 1-.562 1.687-.562 2.312 0 2.438 1.812 3.875 3.937 3.875 1.313 0 2.938-.5 3.938-3l3.187-7.688h20.313l3.187 7.626zm-13.25-32.126l7.313 17.75h-14.75l7.437-17.75z" })));
});
const MemoForwardRef = React.memo(SvgDaOutlined);
MemoForwardRef.displayName = "Da";
export default withSystemIcon(MemoForwardRef, "SvgDaOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DaOutlined.js.map