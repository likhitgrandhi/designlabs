import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUserCloseOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M34.375 31.25c0-8.63 6.995-15.625 15.625-15.625 8.63 0 15.625 6.995 15.625 15.625 0 8.63-6.996 15.625-15.625 15.625-8.63 0-15.625-6.996-15.625-15.625zM50 9.375c-12.081 0-21.875 9.794-21.875 21.875 0 7.277 3.553 13.724 9.02 17.7C25.195 52.935 15.716 62.32 11.6 74.205c-1.54 4.45-.29 8.692 2.419 11.698 2.653 2.943 6.688 4.723 10.98 4.723h21.875a3.125 3.125 0 100-6.25H25c-2.612 0-4.929-1.095-6.337-2.658-1.353-1.5-1.873-3.396-1.156-5.468C22.17 62.785 34.96 53.125 50 53.125c12.081 0 21.875-9.794 21.875-21.875S62.081 9.375 50 9.375z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M64.71 60.29a3.125 3.125 0 10-4.42 4.42l8.728 8.728-8.728 8.727a3.125 3.125 0 104.42 4.42l8.728-8.728 8.727 8.728a3.125 3.125 0 104.42-4.42l-8.728-8.728 8.728-8.727a3.125 3.125 0 10-4.42-4.42l-8.728 8.728-8.727-8.728z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgUserCloseOutlined);
MemoForwardRef.displayName = "UserClose";
export default withSystemIcon(MemoForwardRef, "SvgUserCloseOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UserCloseOutlined.js.map