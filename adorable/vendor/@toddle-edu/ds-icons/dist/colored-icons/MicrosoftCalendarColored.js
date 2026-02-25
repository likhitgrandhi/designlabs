import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgMicrosoftCalendarColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#064A8C", d: "M3 20.726h9.454V29H4.182A1.182 1.182 0 013 27.817v-7.09z" }),
        React.createElement("path", { fill: "#0364B8", d: "M28.998 8.91H3V4.35a1.3 1.3 0 011.239-1.35h23.516a1.3 1.3 0 011.243 1.35V8.91zM12.454 13.636H3v8.272h9.454v-8.272z" }),
        React.createElement("path", { fill: "#0364B8", d: "M21.909 20.726H11.274V29h10.635v-8.273z" }),
        React.createElement("path", { fill: "#0078D4", d: "M20.726 20.726h8.272v7.09A1.182 1.182 0 0127.817 29h-7.09v-8.273zM12.454 7.728H3v7.09h9.454v-7.09z" }),
        React.createElement("path", { fill: "#0078D4", d: "M21.909 13.636H11.274v8.272h10.635v-8.272z" }),
        React.createElement("path", { fill: "#28A8EA", d: "M20.727 7.728h-9.454v7.09h9.454v-7.09z" }),
        React.createElement("path", { fill: "#50D9FF", d: "M28.998 7.728h-8.272V16h8.272V7.728z" }),
        React.createElement("path", { fill: "#28A8EA", d: "M28.998 14.819h-8.272v7.09h8.272v-7.09z" })));
});
const MemoForwardRef = React.memo(SvgMicrosoftCalendarColored);
MemoForwardRef.displayName = "MicrosoftCalendar";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=MicrosoftCalendarColored.js.map