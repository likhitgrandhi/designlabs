import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgPowerschoolColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#53B9EC", d: "M17.61 2h-4.744a.572.572 0 00-.33.106.571.571 0 00-.272.484V28.85h-2.016V2.605a.566.566 0 00-.565-.58H6.566a.565.565 0 00-.565.58v26.787a.583.583 0 00.51.605.567.567 0 00.623-.577V3.155h1.98V29.42a.569.569 0 00.569.565h3.15a.566.566 0 00.565-.565V3.56a.426.426 0 01.426-.426h3.785c4.982 0 8.885 3.978 8.885 9.069 0 5.09-3.903 9.07-8.885 9.07h-1.097v-1.739h.508a7.358 7.358 0 007.367-7.225c.055-4.103-3.374-7.467-7.488-7.467h-.952a.569.569 0 00-.575.565v2.987a.696.696 0 00.638.62h.571a3.108 3.108 0 013.132 2.941 3.063 3.063 0 01-3.056 3.177h-.68a.584.584 0 00-.605.511.57.57 0 00.566.605h.643a4.25 4.25 0 004.266-4.048 4.2 4.2 0 00-4.19-4.32h-.145V5.975h.393c3.48 0 6.4 2.845 6.348 6.325a6.225 6.225 0 01-6.233 6.113h-1.073a.569.569 0 00-.575.568v2.842a.568.568 0 00.569.565h1.662c5.617 0 10.019-4.477 10.019-10.194C27.622 6.477 23.232 2 17.609 2z" })));
});
const MemoForwardRef = React.memo(SvgPowerschoolColored);
MemoForwardRef.displayName = "Powerschool";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=PowerschoolColored.js.map