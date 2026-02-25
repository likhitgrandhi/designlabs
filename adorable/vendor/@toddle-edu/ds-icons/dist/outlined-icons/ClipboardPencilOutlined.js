import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgClipboardPencilOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M25 13V9a3 3 0 00-3-3H8a3 3 0 00-3 3v16a3 3 0 003 3h5a1 1 0 110 2H8a5 5 0 01-5-5V9a5 5 0 015-5h14a5 5 0 015 5v4a1 1 0 11-2 0z" }),
        React.createElement("path", { d: "M9 5a2 2 0 012-2h8a2 2 0 110 4h-8a2 2 0 01-2-2z" }),
        React.createElement("path", { d: "M20 5a1 1 0 00-1-1h-8a1 1 0 100 2h8a1 1 0 001-1zm2 0a3 3 0 01-3 3h-8a3 3 0 010-6h8a3 3 0 013 3zM26.793 18.207a1.122 1.122 0 00-1.586 0L18 25.414V27h1.587l7.206-7.206a1.123 1.123 0 000-1.587zm1.414-1.415a3.123 3.123 0 010 4.416l-7.5 7.5A1.001 1.001 0 0120 29L17 29a1 1 0 01-1-1v-3l.005-.099a1 1 0 01.288-.608l7.5-7.5a3.122 3.122 0 014.414 0z" }),
        React.createElement("path", { d: "M26.707 21.293l-1.414 1.414-3-3 1.414-1.414 3 3z" })));
});
const MemoForwardRef = React.memo(SvgClipboardPencilOutlined);
MemoForwardRef.displayName = "ClipboardPencil";
export default withSystemIcon(MemoForwardRef, "SvgClipboardPencilOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ClipboardPencilOutlined.js.map