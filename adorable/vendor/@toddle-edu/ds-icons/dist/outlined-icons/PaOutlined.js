import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPaOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M20.375 35.313h5.75c4.875 0 9.563.937 9.563 6.187S31 48 25.874 48h-5.5V35.312zm-3.188-6.626c-3.187 0-4.687 1.5-4.687 4.688v35.688c0 3.75 2.625 4.437 3.938 4.437 1.312 0 3.937-.688 3.937-4.438V54.626h6.063c9.375 0 17.187-3.375 17.187-13.125 0-9.25-6.563-12.813-16.688-12.813h-9.75zM77.361 70.438c1.063 2.562 2.688 3.062 4 3.062 2.125 0 4.063-1.5 4.063-4.063 0-.5-.063-1.25-.5-2.25L69.11 31.876c-1.5-3.313-3.437-3.75-4.937-3.75-1.5 0-3.375.438-4.875 3.75L43.36 67.313c-.437 1-.562 1.687-.562 2.312 0 2.438 1.812 3.875 3.937 3.875 1.313 0 2.938-.5 3.938-3l3.187-7.688h20.313l3.187 7.626zm-13.25-32.126l7.313 17.75h-14.75l7.437-17.75z" })));
});
const MemoForwardRef = React.memo(SvgPaOutlined);
MemoForwardRef.displayName = "Pa";
export default withSystemIcon(MemoForwardRef, "SvgPaOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PaOutlined.js.map