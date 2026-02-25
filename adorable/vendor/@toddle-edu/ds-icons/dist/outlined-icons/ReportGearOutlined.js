import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgReportGearOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M3 8v16a5 5 0 005 5h5.6l.102-.005a1 1 0 000-1.99L13.6 27H8a3 3 0 01-3-3V8a3 3 0 013-3h16a3 3 0 013 3v5.6a1 1 0 102 0V8a5 5 0 00-5-5H8a5 5 0 00-5 5z" }),
        React.createElement("path", { d: "M26 24a2 2 0 10-4 0 2 2 0 004 0zm2 0a4 4 0 11-8 0 4 4 0 018 0z" }),
        React.createElement("path", { d: "M23 20.667V19a1 1 0 112 0v1.667a1 1 0 01-2 0zM27.333 23H29a1 1 0 110 2h-1.667a1 1 0 010-2zM23 29v-1.667a1 1 0 112 0V29a1 1 0 01-2 0zM19 23h1.666a1 1 0 110 2H19a1 1 0 010-2zM25.65 20.936l1.179-1.179a1 1 0 011.414 1.415l-1.179 1.178a1 1 0 01-1.414-1.414zM19.757 26.829l1.179-1.18a1 1 0 011.414 1.415l-1.179 1.179a1 1 0 01-1.414-1.414zM20.936 22.35l-1.178-1.178a1 1 0 111.414-1.415l1.179 1.179a1 1 0 01-1.415 1.414zM26.829 28.243l-1.18-1.179a1 1 0 011.415-1.414l1.179 1.179a1 1 0 01-1.414 1.414zM21.293 8.293a1 1 0 111.414 1.414l-6 6a1 1 0 01-1.414 0L13 13.414l-2.293 2.293a1 1 0 11-1.414-1.414l3-3 .076-.068a1 1 0 011.338.068L16 13.586l5.293-5.293z" }),
        React.createElement("path", { d: "M21 13v-3h-3a1 1 0 110-2h4a1 1 0 011 1v4a1 1 0 11-2 0zM13.75 19a1 1 0 110 2H10a1 1 0 110-2h3.75z" })));
});
const MemoForwardRef = React.memo(SvgReportGearOutlined);
MemoForwardRef.displayName = "ReportGear";
export default withSystemIcon(MemoForwardRef, "SvgReportGearOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ReportGearOutlined.js.map