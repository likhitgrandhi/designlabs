import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgJournalTickOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M12.5 21.875c0-8.63 6.996-15.625 15.625-15.625h43.75c8.63 0 15.625 6.996 15.625 15.625v28.516a3.125 3.125 0 11-6.25 0V21.875a9.375 9.375 0 00-9.375-9.375h-43.75a9.375 9.375 0 00-9.375 9.375v50h12.5a3.125 3.125 0 110 6.25h-12.5a9.375 9.375 0 009.375 9.375h12.5a3.125 3.125 0 110 6.25h-12.5c-8.63 0-15.625-6.996-15.625-15.625v-56.25z" }),
        React.createElement("path", { d: "M86.626 67.792a3.125 3.125 0 10-4.502-4.334l-21.811 22.66-8.062-8.374a3.125 3.125 0 10-4.502 4.334L58.06 92.792a3.125 3.125 0 004.503 0l24.062-25z" })));
});
const MemoForwardRef = React.memo(SvgJournalTickOutlined);
MemoForwardRef.displayName = "JournalTick";
export default withSystemIcon(MemoForwardRef, "SvgJournalTickOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=JournalTickOutlined.js.map