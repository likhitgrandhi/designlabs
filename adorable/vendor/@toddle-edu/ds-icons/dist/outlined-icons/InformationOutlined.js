import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgInformationOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M59.375 68.75c0 1.726-1.4 3.125-3.125 3.125H50a3.125 3.125 0 01-3.125-3.125V50H43.75a3.125 3.125 0 110-6.25H50c1.726 0 3.125 1.4 3.125 3.125v18.75h3.125c1.726 0 3.125 1.4 3.125 3.125zM50 28.125a4.688 4.688 0 110 9.375 4.688 4.688 0 010-9.375z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50C6.25 25.837 25.838 6.25 50 6.25S93.75 25.837 93.75 50c0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50zM50 12.5c-20.71 0-37.5 16.79-37.5 37.5S29.29 87.5 50 87.5 87.5 70.71 87.5 50 70.71 12.5 50 12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgInformationOutlined);
MemoForwardRef.displayName = "Information";
export default withSystemIcon(MemoForwardRef, "SvgInformationOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=InformationOutlined.js.map