import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgClipboardTickOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M28.125 18.75h.534A9.379 9.379 0 0037.5 25h25a9.379 9.379 0 008.841-6.25h.534a9.375 9.375 0 019.375 9.375V56.25a3.125 3.125 0 106.25 0V28.125c0-8.63-6.996-15.625-15.625-15.625h-.534A9.379 9.379 0 0062.5 6.25h-25a9.379 9.379 0 00-8.841 6.25h-.534c-8.63 0-15.625 6.996-15.625 15.625v50c0 8.63 6.996 15.625 15.625 15.625h18.75a3.125 3.125 0 100-6.25h-18.75a9.375 9.375 0 01-9.375-9.375v-50a9.375 9.375 0 019.375-9.375zm9.375 0a3.125 3.125 0 110-6.25h25a3.125 3.125 0 110 6.25h-25z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M86.585 70.96a3.125 3.125 0 10-4.42-4.42L62.5 86.206l-7.165-7.166a3.125 3.125 0 10-4.42 4.42l9.375 9.375a3.125 3.125 0 004.42 0L86.585 70.96z" })));
});
const MemoForwardRef = React.memo(SvgClipboardTickOutlined);
MemoForwardRef.displayName = "ClipboardTick";
export default withSystemIcon(MemoForwardRef, "SvgClipboardTickOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ClipboardTickOutlined.js.map