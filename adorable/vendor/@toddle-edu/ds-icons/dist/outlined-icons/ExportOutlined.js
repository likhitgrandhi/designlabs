import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgExportOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M38.415 16.54a3.125 3.125 0 104.42 4.42l4.04-4.04v29.955a3.125 3.125 0 106.25 0V16.919l4.04 4.04a3.125 3.125 0 104.42-4.419l-9.373-9.372a3.115 3.115 0 00-2.208-.918H49.996a3.115 3.115 0 00-2.205.915l-9.375 9.375z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 78.125c0 8.628 6.988 15.625 15.62 15.625h56.26c8.632 0 15.62-6.997 15.62-15.625v-25c0-.98-.45-1.854-1.156-2.427a9.394 9.394 0 00-.719-1.115L76.25 28.75a9.375 9.375 0 00-7.5-3.75h-7.813a3.125 3.125 0 100 6.25h7.813c.984 0 1.91.463 2.5 1.25L84.375 50H65.312l.004.015a3.125 3.125 0 00-2.816 3.11c0 6.904-5.596 12.5-12.5 12.5s-12.5-5.596-12.5-12.5a3.125 3.125 0 00-2.816-3.11l.004-.015H15.625L28.75 32.5a3.125 3.125 0 012.5-1.25h7.813a3.125 3.125 0 100-6.25H31.25c-2.95 0-5.73 1.39-7.5 3.75L8.125 49.583a9.384 9.384 0 00-.719 1.115 3.119 3.119 0 00-1.156 2.427v25zM31.51 56.25H12.5v21.875c0 5.18 4.194 9.375 9.37 9.375h56.26c5.177 0 9.37-4.195 9.37-9.375V56.25H68.49c-1.487 8.868-9.2 15.625-18.49 15.625S32.997 65.118 31.51 56.25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgExportOutlined);
MemoForwardRef.displayName = "Export";
export default withSystemIcon(MemoForwardRef, "SvgExportOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ExportOutlined.js.map