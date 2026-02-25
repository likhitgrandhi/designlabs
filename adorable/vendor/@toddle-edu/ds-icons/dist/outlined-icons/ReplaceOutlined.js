import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgReplaceOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M15.625 6.25a9.375 9.375 0 00-9.375 9.375v25A9.375 9.375 0 0015.625 50h25A9.375 9.375 0 0050 40.625v-25a9.375 9.375 0 00-9.375-9.375h-25zM12.5 15.625c0-1.726 1.4-3.125 3.125-3.125h25c1.726 0 3.125 1.4 3.125 3.125v25c0 1.726-1.4 3.125-3.125 3.125h-25a3.125 3.125 0 01-3.125-3.125v-25zM59.375 50A9.375 9.375 0 0050 59.375v25a9.375 9.375 0 009.375 9.375h25a9.375 9.375 0 009.375-9.375v-25A9.375 9.375 0 0084.375 50h-25zm-3.125 9.375c0-1.726 1.4-3.125 3.125-3.125h25c1.726 0 3.125 1.4 3.125 3.125v25c0 1.726-1.4 3.125-3.125 3.125h-25a3.125 3.125 0 01-3.125-3.125v-25z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M56.25 18.75c0-1.726 1.4-3.125 3.125-3.125h9.375c8.63 0 15.625 6.995 15.625 15.625v1.83l.915-.915a3.125 3.125 0 114.42 4.42l-6.25 6.25a3.125 3.125 0 01-4.42 0l-6.25-6.25a3.125 3.125 0 114.42-4.42l.915.916V31.25a9.375 9.375 0 00-9.375-9.375h-9.375a3.125 3.125 0 01-3.125-3.125zM43.75 81.25c0 1.726-1.4 3.125-3.125 3.125H31.25c-8.63 0-15.625-6.996-15.625-15.625v-1.83l-.915.915a3.125 3.125 0 11-4.42-4.42l6.25-6.25a3.125 3.125 0 014.42 0l6.25 6.25a3.125 3.125 0 11-4.42 4.42l-.915-.916v1.831a9.375 9.375 0 009.375 9.375h9.375c1.726 0 3.125 1.4 3.125 3.125z" })));
});
const MemoForwardRef = React.memo(SvgReplaceOutlined);
MemoForwardRef.displayName = "Replace";
export default withSystemIcon(MemoForwardRef, "SvgReplaceOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ReplaceOutlined.js.map