import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTagOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M34.375 28.125a9.375 9.375 0 100 18.75 9.375 9.375 0 100-18.75zM31.25 37.5a3.125 3.125 0 116.25 0 3.125 3.125 0 01-6.25 0z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M18.75 12.5a9.375 9.375 0 00-9.375 9.375v25.536c0 2.487.988 4.871 2.746 6.63l34.375 34.374a9.375 9.375 0 0013.258 0L85.29 62.88a9.375 9.375 0 000-13.258L50.915 15.246a9.375 9.375 0 00-6.629-2.746H18.75zm-3.125 9.375c0-1.726 1.4-3.125 3.125-3.125h25.536c.829 0 1.624.33 2.21.915L80.87 54.04a3.125 3.125 0 010 4.42L55.335 83.996a3.125 3.125 0 01-4.42 0L16.54 49.62a3.125 3.125 0 01-.915-2.21V21.875z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTagOutlined);
MemoForwardRef.displayName = "Tag";
export default withSystemIcon(MemoForwardRef, "SvgTagOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TagOutlined.js.map