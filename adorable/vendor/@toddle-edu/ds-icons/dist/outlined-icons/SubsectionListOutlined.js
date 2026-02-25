import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSubsectionListOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M28.125 21.875a9.379 9.379 0 01-6.25 8.841v9.909a6.25 6.25 0 006.25 6.25h6.783a9.379 9.379 0 018.842-6.25 9.375 9.375 0 110 18.75 9.379 9.379 0 01-8.842-6.25h-6.783c-2.277 0-4.411-.609-6.25-1.672V68.75a6.25 6.25 0 006.25 6.25h6.783a9.379 9.379 0 018.842-6.25 9.375 9.375 0 110 18.75 9.379 9.379 0 01-8.842-6.25h-6.783c-6.904 0-12.5-5.596-12.5-12.5V30.716a9.379 9.379 0 01-6.25-8.841 9.375 9.375 0 1118.75 0zM18.75 18.75a3.125 3.125 0 100 6.25 3.125 3.125 0 000-6.25zm25 34.375a3.125 3.125 0 110-6.25 3.125 3.125 0 010 6.25zm-3.125 25a3.125 3.125 0 106.25 0 3.125 3.125 0 00-6.25 0z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M37.5 18.75a3.125 3.125 0 100 6.25h50a3.125 3.125 0 100-6.25h-50zM59.375 78.125c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125zM62.5 46.875a3.125 3.125 0 100 6.25h25a3.125 3.125 0 100-6.25h-25z" })));
});
const MemoForwardRef = React.memo(SvgSubsectionListOutlined);
MemoForwardRef.displayName = "SubsectionList";
export default withSystemIcon(MemoForwardRef, "SvgSubsectionListOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SubsectionListOutlined.js.map