import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSectionListOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M18.75 31.25a9.375 9.375 0 100-18.75 9.375 9.375 0 100 18.75zm-3.125-9.375a3.125 3.125 0 116.25 0 3.125 3.125 0 01-6.25 0zM18.75 87.5a9.375 9.375 0 100-18.75 9.375 9.375 0 100 18.75zm-3.125-9.375a3.125 3.125 0 116.25 0 3.125 3.125 0 01-6.25 0zM28.125 50a9.375 9.375 0 11-18.75 0 9.375 9.375 0 1118.75 0zm-9.375-3.125a3.125 3.125 0 100 6.25 3.125 3.125 0 000-6.25z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M40.625 18.75a3.125 3.125 0 100 6.25h43.75a3.125 3.125 0 100-6.25h-43.75zM37.5 78.125c0-1.726 1.4-3.125 3.125-3.125h43.75a3.125 3.125 0 110 6.25h-43.75a3.125 3.125 0 01-3.125-3.125zM40.625 46.875a3.125 3.125 0 100 6.25h43.75a3.125 3.125 0 100-6.25h-43.75z" })));
});
const MemoForwardRef = React.memo(SvgSectionListOutlined);
MemoForwardRef.displayName = "SectionList";
export default withSystemIcon(MemoForwardRef, "SvgSectionListOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SectionListOutlined.js.map