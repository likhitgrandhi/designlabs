import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCloseCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M32.165 32.165a3.125 3.125 0 014.42 0L50 45.581l13.415-13.416a3.125 3.125 0 114.42 4.42L54.419 50l13.416 13.415a3.125 3.125 0 11-4.42 4.42L50 54.419 36.585 67.835a3.125 3.125 0 11-4.42-4.42L45.581 50 32.165 36.585a3.125 3.125 0 010-4.42z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50C6.25 25.837 25.837 6.25 50 6.25c24.162 0 43.75 19.587 43.75 43.75 0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50zM50 12.5c-20.71 0-37.5 16.79-37.5 37.5S29.29 87.5 50 87.5 87.5 70.71 87.5 50 70.71 12.5 50 12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCloseCircleOutlined);
MemoForwardRef.displayName = "CloseCircle";
export default withSystemIcon(MemoForwardRef, "SvgCloseCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CloseCircleOutlined.js.map