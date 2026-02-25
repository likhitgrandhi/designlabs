import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLinkSimpleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M79.04 20.96c-5.683-5.684-14.897-5.684-20.58 0l-9.375 9.375a3.125 3.125 0 11-4.42-4.42l9.375-9.375c8.124-8.124 21.296-8.124 29.42 0 8.124 8.124 8.124 21.296 0 29.42l-9.375 9.375a3.125 3.125 0 11-4.42-4.42l9.375-9.375c5.684-5.683 5.684-14.897 0-20.58z" }),
        React.createElement("path", { d: "M64.71 35.29a3.125 3.125 0 010 4.42l-25 25a3.125 3.125 0 11-4.42-4.42l25-25a3.125 3.125 0 014.42 0z" }),
        React.createElement("path", { d: "M30.334 49.085a3.125 3.125 0 10-4.42-4.42L16.54 54.04c-8.124 8.124-8.124 21.296 0 29.42 8.124 8.124 21.296 8.124 29.42 0l9.375-9.375a3.125 3.125 0 10-4.42-4.42L41.54 79.04c-5.683 5.683-14.897 5.683-20.58 0-5.684-5.683-5.684-14.897 0-20.58l9.375-9.375z" })));
});
const MemoForwardRef = React.memo(SvgLinkSimpleOutlined);
MemoForwardRef.displayName = "LinkSimple";
export default withSystemIcon(MemoForwardRef, "SvgLinkSimpleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LinkSimpleOutlined.js.map