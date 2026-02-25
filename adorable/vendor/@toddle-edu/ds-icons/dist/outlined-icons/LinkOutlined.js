import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLinkOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M58.46 20.96c5.683-5.684 14.897-5.684 20.58 0 5.684 5.683 5.684 14.897 0 20.58L67.3 53.282c-6.102 6.102-15.996 6.102-22.097 0l-2.367-2.367a3.125 3.125 0 10-4.42 4.42l2.367 2.367c8.543 8.542 22.393 8.542 30.936 0L83.46 45.96c8.124-8.124 8.124-21.296 0-29.42-8.124-8.124-21.296-8.124-29.42 0l-9.375 9.375a3.125 3.125 0 104.42 4.42l9.375-9.375z" }),
        React.createElement("path", { d: "M32.7 46.718c6.102-6.102 15.996-6.102 22.097 0l2.367 2.367a3.125 3.125 0 104.42-4.42L59.217 42.3c-8.543-8.543-22.393-8.543-30.936 0L16.539 54.04c-8.124 8.124-8.124 21.296 0 29.42 8.124 8.124 21.296 8.124 29.42 0l9.375-9.375a3.125 3.125 0 10-4.42-4.42L41.54 79.04c-5.683 5.683-14.897 5.683-20.58 0-5.684-5.683-5.684-14.897 0-20.58L32.7 46.718z" })));
});
const MemoForwardRef = React.memo(SvgLinkOutlined);
MemoForwardRef.displayName = "Link";
export default withSystemIcon(MemoForwardRef, "SvgLinkOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LinkOutlined.js.map