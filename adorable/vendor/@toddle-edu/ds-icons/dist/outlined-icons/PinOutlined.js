import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPinOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M57.165 7.165a3.125 3.125 0 000 4.42l.916.915-19.078 19.077c-4.906-3.89-12.057-3.567-16.592.967l-8.996 8.996a3.125 3.125 0 000 4.42l18.103 18.102-18.103 18.103a3.125 3.125 0 104.42 4.42l18.102-18.103L54.04 86.585a3.125 3.125 0 004.42 0l8.996-8.996c4.534-4.535 4.856-11.686.967-16.593L87.5 41.92l.915.916a3.125 3.125 0 104.42-4.42L64.71 10.29l-3.125-3.125a3.125 3.125 0 00-4.42 0zM83.081 37.5L62.5 16.92 41.272 38.146a3.125 3.125 0 01-4.42 0l-1.183-1.183a6.25 6.25 0 00-8.838 0l-6.787 6.786L56.25 79.956l6.786-6.787a6.25 6.25 0 000-8.838l-1.183-1.184a3.126 3.126 0 010-4.42L83.08 37.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPinOutlined);
MemoForwardRef.displayName = "Pin";
export default withSystemIcon(MemoForwardRef, "SvgPinOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PinOutlined.js.map