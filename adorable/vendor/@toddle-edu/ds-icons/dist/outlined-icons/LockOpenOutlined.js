import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLockOpenOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50 71.875a4.688 4.688 0 110-9.375 4.688 4.688 0 010 9.375z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M28.125 28.125C28.125 16.044 37.919 6.25 50 6.25c7.612 0 14.314 3.89 18.227 9.777a3.125 3.125 0 01-5.204 3.46C60.218 15.27 55.432 12.5 50 12.5c-8.63 0-15.625 6.995-15.625 15.625v3.125H62.5c17.259 0 31.25 13.991 31.25 31.25S79.759 93.75 62.5 93.75h-25c-17.259 0-31.25-13.991-31.25-31.25 0-13.993 9.197-25.837 21.875-29.82v-4.555zM37.5 37.5c-13.807 0-25 11.193-25 25s11.193 25 25 25h25c13.807 0 25-11.193 25-25s-11.193-25-25-25h-25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgLockOpenOutlined);
MemoForwardRef.displayName = "LockOpen";
export default withSystemIcon(MemoForwardRef, "SvgLockOpenOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LockOpenOutlined.js.map