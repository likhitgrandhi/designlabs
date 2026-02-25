import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 9.375C27.563 9.375 9.375 27.563 9.375 50S27.563 90.625 50 90.625 90.625 72.437 90.625 50 72.437 9.375 50 9.375zM15.625 50c0-18.985 15.39-34.375 34.375-34.375S84.375 31.015 84.375 50 68.985 84.375 50 84.375 15.625 68.985 15.625 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCircleOutlined);
MemoForwardRef.displayName = "Circle";
export default withSystemIcon(MemoForwardRef, "SvgCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CircleOutlined.js.map