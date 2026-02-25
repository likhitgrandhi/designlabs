import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDisableOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 93.75c24.162 0 43.75-19.588 43.75-43.75C93.75 25.837 74.162 6.25 50 6.25S6.25 25.837 6.25 50c0 24.162 19.587 43.75 43.75 43.75zm24.215-15.115A37.351 37.351 0 0150 87.5c-20.71 0-37.5-16.79-37.5-37.5 0-9.23 3.335-17.682 8.865-24.215l52.85 52.85zm4.42-4.42l-52.85-52.85A37.35 37.35 0 0150 12.5c20.71 0 37.5 16.79 37.5 37.5a37.35 37.35 0 01-8.865 24.215z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgDisableOutlined);
MemoForwardRef.displayName = "Disable";
export default withSystemIcon(MemoForwardRef, "SvgDisableOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DisableOutlined.js.map