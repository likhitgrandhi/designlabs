import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgClassSummaryOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M70.96 29.04a3.116 3.116 0 01.915 2.21v12.5a3.125 3.125 0 11-6.25 0v-4.956L52.21 52.21a3.125 3.125 0 01-4.42 0l-7.165-7.166-7.165 7.166a3.125 3.125 0 11-4.42-4.42l9.375-9.375a3.125 3.125 0 014.42 0L50 45.581l11.206-11.206H56.25a3.125 3.125 0 110-6.25h12.5c.8 0 1.6.305 2.21.915zM28.125 68.75c0-1.726 1.4-3.125 3.125-3.125h37.5a3.125 3.125 0 110 6.25h-37.5a3.125 3.125 0 01-3.125-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M12.5 21.875c0-8.63 6.996-15.625 15.625-15.625h43.75c8.63 0 15.625 6.996 15.625 15.625v56.25c0 8.63-6.996 15.625-15.625 15.625h-43.75c-8.63 0-15.625-6.996-15.625-15.625v-56.25zM28.125 12.5a9.375 9.375 0 00-9.375 9.375v56.25a9.375 9.375 0 009.375 9.375h43.75a9.375 9.375 0 009.375-9.375v-56.25a9.375 9.375 0 00-9.375-9.375h-43.75z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgClassSummaryOutlined);
MemoForwardRef.displayName = "ClassSummary";
export default withSystemIcon(MemoForwardRef, "SvgClassSummaryOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ClassSummaryOutlined.js.map