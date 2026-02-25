import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCopyOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M25 9.375C16.37 9.375 9.375 16.371 9.375 25v37.5a3.125 3.125 0 106.25 0V25A9.375 9.375 0 0125 15.625h37.5a3.125 3.125 0 100-6.25H25z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M21.875 34.375c0-6.904 5.596-12.5 12.5-12.5h43.75c6.904 0 12.5 5.596 12.5 12.5v43.75c0 6.904-5.596 12.5-12.5 12.5h-43.75c-6.904 0-12.5-5.596-12.5-12.5v-43.75zm12.5-6.25h43.75a6.25 6.25 0 016.25 6.25v43.75a6.25 6.25 0 01-6.25 6.25h-43.75a6.25 6.25 0 01-6.25-6.25v-43.75a6.25 6.25 0 016.25-6.25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCopyOutlined);
MemoForwardRef.displayName = "Copy";
export default withSystemIcon(MemoForwardRef, "SvgCopyOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CopyOutlined.js.map