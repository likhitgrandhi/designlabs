import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLockOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M45.313 67.188a4.688 4.688 0 109.375 0 4.688 4.688 0 00-9.376 0z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M50 6.25c-12.081 0-21.875 9.794-21.875 21.875v4.556C15.447 36.663 6.25 48.507 6.25 62.5c0 17.259 13.991 31.25 31.25 31.25h25c17.259 0 31.25-13.991 31.25-31.25 0-13.993-9.197-25.837-21.875-29.82v-4.555C71.875 16.044 62.081 6.25 50 6.25zM37.48 37.5h25.04c13.798.01 24.98 11.2 24.98 25 0 13.807-11.193 25-25 25h-25c-13.807 0-25-11.193-25-25 0-13.8 11.182-24.99 24.98-25zm25.042-6.25h3.103v-3.125c0-8.63-6.996-15.625-15.625-15.625-8.63 0-15.625 6.996-15.625 15.625v3.125h28.147z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgLockOutlined);
MemoForwardRef.displayName = "Lock";
export default withSystemIcon(MemoForwardRef, "SvgLockOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LockOutlined.js.map